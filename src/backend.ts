// Copied from astroeph-c/shared/ts: change it there.
// The compiled library and the memory shared with it. Arguments that are not
// plain numbers are written to a small block of working memory, whose
// addresses are passed; results are read back from there.

import { ErrorCode, INTERFACE, type Library, checked } from "./generated.js";

/** What each package (native, WebAssembly) provides. */
export interface Backend {
  readonly library: Library;
  /** Bytes in an address: 4 or 8. */
  readonly pointerSize: 4 | 8;
  /** Address of the working memory. */
  readonly address: number;
  /** The working memory, WORK_SIZE bytes. */
  view(): DataView;
  /** A copy of the library's memory. */
  copy(address: number, bytes: number): DataView;
  /** Calls `use` with the address of a copy of `bytes`. */
  withBytes<T>(bytes: Uint8Array, use: (address: number) => T): T;
  /** Bytes in a file; only where data files can be opened by path. */
  fileSize?(path: string): number;
  /**
   * Called when an engine or small body has taken about `bytes` more memory,
   * so that the garbage collector knows, and nothing is left when a thread
   * ends.
   */
  took?(kind: Kind, handle: number, bytes: number): void;
}

/** What an address stands for. */
export type Kind = "engine" | "smallBody";

export const WORK_SIZE = 65536;

let backend: Backend | undefined;

export function setBackend(b: Backend): void {
  const { library } = b;
  // An old build may lack the function.
  const found = typeof library.aeph_interface === "function" ? library.aeph_interface() : "none";
  if (found !== INTERFACE) {
    throw new AstroEphError(
      0,
      "the compiled AstroEph library does not belong to this version of the package " +
        `(interface ${found} instead of ${INTERFACE}): build it again`,
    );
  }
  backend = { ...b, library: checked(library) };
}

export function getBackend(): Backend {
  if (!backend) {
    throw new AstroEphError(0, "call and await init() first");
  }
  return backend;
}

/** Every error of this package. */
export class AstroEphError extends Error {
  /** One of ErrorCode (0 if the library was not ready). */
  readonly code: number;

  constructor(code: number, message: string) {
    super(message);
    this.name = "AstroEphError";
    this.code = code;
  }
}

function shown(x: unknown): string {
  return typeof x === "string" ? JSON.stringify(x) : String(x);
}

/** `x`, if it is a whole number that the library can take. */
export function whole(what: string, x: number, error: number): number {
  if (typeof x === "number" && x === (x | 0)) {
    return x;
  }
  throw new AstroEphError(error, `${what} must be a whole number, not ${shown(x)}`);
}

/** `x`, if it is a number; the library itself refuses NaN and infinity. */
export function real(what: string, x: number): number {
  if (typeof x === "number") {
    return x;
  }
  throw new AstroEphError(ErrorCode.NotFinite, `${what} must be a number, not ${shown(x)}`);
}

/** Arguments and results of one call. */
export class Call {
  readonly backend = getBackend();
  readonly library = this.backend.library;
  // Offset 0 stays unused.
  private used = 8;

  /** Address of `bytes` new bytes, all zero. */
  space(bytes: number): number {
    const at = this.used;
    const end = at + Math.ceil(bytes / 8) * 8;
    if (end > WORK_SIZE) {
      throw new AstroEphError(ErrorCode.OutOfRange, "too much data for one call");
    }
    const v = this.backend.view();
    new Uint8Array(v.buffer, v.byteOffset + at, end - at).fill(0);
    this.used = end;
    return this.backend.address + at;
  }

  /** The working memory and the place of `address` in it. */
  private at(address: number): [DataView, number] {
    return [this.backend.view(), address - this.backend.address];
  }

  read<T>(address: number, reader: (v: DataView, at: number) => T): T {
    return reader(...this.at(address));
  }

  readNumber(address: number): number {
    const [v, at] = this.at(address);
    return v.getFloat64(at, true);
  }

  readInt(address: number): number {
    const [v, at] = this.at(address);
    return v.getInt32(at, true);
  }

  readPointer(address: number): number {
    const [v, at] = this.at(address);
    return this.backend.pointerSize === 4 ? v.getUint32(at, true) : Number(v.getBigUint64(at, true));
  }

  readText(address: number, capacity: number): string {
    const [v, at] = this.at(address);
    const bytes = new Uint8Array(v.buffer, v.byteOffset + at, capacity);
    return new TextDecoder().decode(bytes.slice(0, bytes.indexOf(0)));
  }

  /** Numbers of bodies, one after another. */
  bodies(values: readonly number[]): number {
    const address = this.space(4 * values.length);
    const [v, at] = this.at(address);
    for (let i = 0; i < values.length; i++) {
      v.setInt32(at + 4 * i, whole("body", values[i] as number, ErrorCode.BadCode), true);
    }
    return address;
  }

  /** Numbers as 64-bit floats, one after another. */
  floats(values: readonly number[]): number {
    const address = this.space(8 * values.length);
    const [v, at] = this.at(address);
    values.forEach((x, i) => v.setFloat64(at + 8 * i, real("value", x), true));
    return address;
  }

  text(s: string): number {
    const bytes = new TextEncoder().encode(s);
    const address = this.space(bytes.length + 1);
    const [v, at] = this.at(address);
    new Uint8Array(v.buffer, v.byteOffset + at).set(bytes);
    return address;
  }

  /** Writes a number from one of the lists, e.g. Ayanamsha. */
  setCode(address: number, what: string, value: number): void {
    const [v, at] = this.at(address);
    v.setInt32(at, whole(what, value, ErrorCode.BadCode), true);
  }

  /** Throws unless `status` is 0. */
  check(status: number): void {
    if (status === 0) {
      return;
    }
    const buffer = this.space(512);
    this.library.aeph_last_error(buffer, 512);
    throw new AstroEphError(status, this.readText(buffer, 512));
  }

  /** As check, but `false` if nothing was found. */
  found(status: number): boolean {
    if (status === ErrorCode.NotFound) {
      return false;
    }
    this.check(status);
    return true;
  }

  /** Runs a function that returns a list, and reads the list. */
  list<T>(
    size: number,
    reader: (v: DataView, at: number) => T,
    run: (out: number, count: number) => number,
  ): T[] {
    const out = this.space(8);
    const count = this.space(8);
    this.check(run(out, count));
    const n = this.readPointer(count);
    if (n === 0) {
      return [];
    }
    const address = this.readPointer(out);
    try {
      const v = this.backend.copy(address, n * size);
      return Array.from({ length: n }, (_, i) => reader(v, i * size));
    } finally {
      this.library.aeph_free(address);
    }
  }
}
