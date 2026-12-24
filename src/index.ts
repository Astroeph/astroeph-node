import { type Backend, WORK_SIZE, setBackend } from "./backend.js";
import type { Library } from "./generated.js";

export * from "./api.js";

/** The compiled add-on (native/src/lib.rs). */
interface Addon extends Library {
  /** Counts memory for an engine (kind 0) or small body (1) until it is closed. */
  took(kind: number, handle: number, bytes: number): number;
  address(buffer: ArrayBuffer): number;
  copy(address: number, bytes: number): ArrayBuffer;
}

declare const process: {
  platform: string;
  arch: string;
  dlopen(module: { exports: unknown }, path: string): void;
  getBuiltinModule(id: "node:url"): { fileURLToPath(url: URL): string };
  getBuiltinModule(id: "node:fs"): { statSync(path: string): { size: number } };
};

function load(): Addon {
  const system = `${process.platform}-${process.arch}`;
  const url = new URL(`../prebuilds/${system}/astroeph.node`, import.meta.url);
  const module = { exports: {} as Addon };
  try {
    process.dlopen(module, process.getBuiltinModule("node:url").fileURLToPath(url));
  } catch (cause) {
    throw new Error(`astroeph-node has no working build for ${system}; try astroeph-wasm`, {
      cause,
    });
  }
  return module.exports;
}

const addon = load();
const work = new ArrayBuffer(WORK_SIZE);
const workView = new DataView(work);

const backend: Backend = {
  library: addon,
  pointerSize: 8,
  address: addon.address(work),
  fileSize: (path) => process.getBuiltinModule("node:fs").statSync(path).size,
  took: (kind, handle, bytes) => void addon.took(kind === "engine" ? 0 : 1, handle, bytes),
  view: () => workView,
  copy: (address, bytes) => new DataView(addon.copy(address, bytes)),
  withBytes(bytes, use) {
    // Shared memory has no fixed address for the add-on: copy it.
    const own =
      bytes.buffer instanceof ArrayBuffer ? bytes : new Uint8Array(bytes);
    return use(addon.address(own.buffer as ArrayBuffer) + own.byteOffset);
  },
};
setBackend(backend);
