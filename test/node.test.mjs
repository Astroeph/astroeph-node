import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Worker } from "node:worker_threads";
import * as api from "../dist/index.js";
import { runTests } from "./api.mjs";

runTests(api);

test("data files", () => {
  assert.throws(() => api.Engine.loadFile("/no/such.aeph"), { code: api.ErrorCode.Io });
  const path = process.env.AEPH_FILE;
  if (path) {
    const eph = api.Engine.loadFile(path);
    assert.ok(eph.coverage(api.Body.Mars));
    const bytes = readFileSync(path);
    assert.deepEqual(
      api.Engine.loadBytes(bytes).coverage(api.Body.Mars),
      eph.coverage(api.Body.Mars),
    );
    eph.addBytes(bytes);
    eph.addFile(path);
  }
});

test("in another thread, and with require", async () => {
  const url = new URL("../dist/index.js", import.meta.url);
  const code = `
    import(${JSON.stringify(url.href)}).then(({ Engine, Time, Body }) => {
      const t = Time.fromUtc({ year: 2026 });
      const p = Engine.loadBuiltIn().position(Body.Mars, t);
      require("node:worker_threads").parentPort.postMessage(p);
    });`;
  const workers = [1, 2, 3].map(
    () =>
      new Promise((resolve, reject) => {
        const w = new Worker(code, { eval: true });
        w.once("message", resolve);
        w.once("error", reject);
      }),
  );
  const here = api.Engine.loadBuiltIn().position(api.Body.Mars, api.Time.fromUtc({ year: 2026 }));
  for (const there of await Promise.all(workers)) {
    assert.deepEqual(there, here);
  }
  const required = createRequire(import.meta.url)("../dist/index.js");
  assert.equal(required.Body.Mars, api.Body.Mars);
});

test("what a worker unpacks serves the main thread", async () => {
  const url = new URL("../dist/index.js", import.meta.url);
  const prepare = ({ Engine, Time }) => {
    const start = performance.now();
    Engine.loadBuiltIn().prepare(Time.fromUtc({ year: 1961 }), Time.fromUtc({ year: 2011 }));
    return performance.now() - start;
  };
  const code = `
    import(${JSON.stringify(url.href)}).then((api) => {
      require("node:worker_threads").parentPort.postMessage((${prepare})(api));
    });`;
  const there = await new Promise((resolve, reject) => {
    const w = new Worker(code, { eval: true });
    w.once("message", resolve);
    w.once("error", reject);
  });
  const here = prepare(api);
  assert.ok(here < there / 3, `${there} ms in the worker, then ${here} ms`);
});

test("nothing stays open after a thread has ended", async () => {
  const url = new URL("../dist/index.js", import.meta.url);
  const code = `
    import(${JSON.stringify(url.href)}).then(({ Engine }) => {
      globalThis.open = Array.from({ length: 50_000 }, () => Engine.loadBuiltIn());
      open[0].close();
    });`;
  const run = () =>
    new Promise((resolve, reject) => {
      const w = new Worker(code, { eval: true });
      w.once("exit", resolve);
      w.once("error", reject);
    });
  await run();
  const before = process.memoryUsage().rss;
  for (let i = 0; i < 8; i++) {
    await run();
  }
  // Without cleaning up, each thread leaves about 20 MB.
  const more = process.memoryUsage().rss - before;
  assert.ok(more < 50e6, `${more} bytes more`);
});

test("the garbage collector knows the memory of an engine", () => {
  const module = { exports: {} };
  const path = `../prebuilds/${process.platform}-${process.arch}/astroeph.node`;
  process.dlopen(module, fileURLToPath(new URL(path, import.meta.url)));
  const addon = module.exports;
  const place = new BigUint64Array(1);
  const open = () => {
    assert.equal(addon.aeph_load_built_in(addon.address(place.buffer)), 0);
    return Number(place[0]);
  };
  const [one, two] = [open(), open()];
  const start = addon.took(0, one, 0);
  assert.equal(addon.took(0, one, 5e6) - start, 5e6);
  assert.equal(addon.took(0, one, 1e6) - start, 6e6);
  addon.aeph_close(one);
  addon.aeph_close(one); // Does nothing.
  assert.equal(addon.took(0, two, 0), start);
  addon.aeph_close(two);
});
