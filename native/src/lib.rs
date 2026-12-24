//! The C interface of AstroEph as a Node.js add-on (Node-API version 8).
//!
//! Every function takes numbers and returns a number; addresses are numbers
//! too (they fit: no system uses more than 2^53 bytes of addresses). Only
//! `src/backend.ts` calls these functions; it owns the memory they point to.

#![allow(non_camel_case_types)]

mod generated;

use core::ffi::{CStr, c_char, c_void};
use std::cell::RefCell;
use std::collections::HashMap;

pub type Env = *mut c_void;
pub type Info = *mut c_void;
pub type Value = *mut c_void;
type Callback = unsafe extern "C" fn(Env, Info) -> Value;

// From the Node-API documentation, nodejs.org/api/n-api.html.
// Windows wants to know which program has them.
#[cfg_attr(
    windows,
    link(name = "node.exe", kind = "raw-dylib", modifiers = "+verbatim")
)]
unsafe extern "C" {
    fn napi_get_cb_info(
        env: Env,
        info: Info,
        argc: *mut usize,
        argv: *mut Value,
        this: *mut Value,
        data: *mut *mut c_void,
    ) -> i32;
    fn napi_get_value_double(env: Env, value: Value, result: *mut f64) -> i32;
    fn napi_create_double(env: Env, value: f64, result: *mut Value) -> i32;
    fn napi_create_function(
        env: Env,
        name: *const c_char,
        length: usize,
        callback: Callback,
        data: *mut c_void,
        result: *mut Value,
    ) -> i32;
    fn napi_set_named_property(env: Env, object: Value, name: *const c_char, value: Value) -> i32;
    fn napi_get_arraybuffer_info(
        env: Env,
        buffer: Value,
        data: *mut *mut c_void,
        length: *mut usize,
    ) -> i32;
    fn napi_create_arraybuffer(
        env: Env,
        length: usize,
        data: *mut *mut c_void,
        result: *mut Value,
    ) -> i32;
    fn napi_add_env_cleanup_hook(
        env: Env,
        run: unsafe extern "C" fn(*mut c_void),
        data: *mut c_void,
    ) -> i32;
    fn napi_adjust_external_memory(env: Env, change: i64, result: *mut i64) -> i32;
    fn napi_throw_type_error(env: Env, code: *const c_char, message: *const c_char) -> i32;
}

const MOST_ARGS: usize = 12;

/// The numbers a function was called with.
pub struct Args([f64; MOST_ARGS]);

impl Args {
    fn float(&self, i: usize) -> f64 {
        self.0[i]
    }
    fn int(&self, i: usize) -> i32 {
        self.0[i] as i32
    }
    fn size(&self, i: usize) -> usize {
        self.0[i] as usize
    }
    fn pointer<T>(&self, i: usize) -> *mut T {
        self.0[i] as usize as *mut T
    }
}

struct Values {
    argv: [Value; MOST_ARGS],
    argc: usize,
    /// What the function was registered with.
    data: *mut c_void,
}

unsafe fn values(env: Env, info: Info) -> Values {
    let mut v = Values {
        argv: [core::ptr::null_mut(); MOST_ARGS],
        argc: MOST_ARGS,
        data: core::ptr::null_mut(),
    };
    let this = core::ptr::null_mut();
    let args = v.argv.as_mut_ptr();
    let status = unsafe { napi_get_cb_info(env, info, &mut v.argc, args, this, &mut v.data) };
    if status != 0 {
        v.argc = 0;
    }
    v
}

unsafe fn refuse(env: Env) -> Value {
    unsafe {
        napi_throw_type_error(
            env,
            core::ptr::null(),
            c"AstroEph: wrong arguments".as_ptr(),
        );
    }
    core::ptr::null_mut()
}

unsafe fn number(env: Env, x: f64) -> Value {
    let mut out = core::ptr::null_mut();
    unsafe { napi_create_double(env, x, &mut out) };
    out
}

/// Reads `count` numbers, runs `body` and returns its number.
///
/// # Safety
///
/// `env` and `info` must come from Node.js, in the call it is making now.
pub unsafe fn call(env: Env, info: Info, count: usize, body: impl FnOnce(&Args) -> f64) -> Value {
    let Values { argv, argc, .. } = unsafe { values(env, info) };
    let mut args = Args([0.0; MOST_ARGS]);
    let read = |(i, x): (usize, &mut f64)| unsafe { napi_get_value_double(env, argv[i], x) == 0 };
    if argc != count || !args.0[..count].iter_mut().enumerate().all(read) {
        return unsafe { refuse(env) };
    }
    unsafe { number(env, body(&args)) }
}

/// address(buffer): where an ArrayBuffer's bytes are.
unsafe extern "C" fn address(env: Env, info: Info) -> Value {
    unsafe {
        let Values { argv, argc, .. } = values(env, info);
        let (mut data, mut length) = (core::ptr::null_mut(), 0);
        if argc != 1 || napi_get_arraybuffer_info(env, argv[0], &mut data, &mut length) != 0 {
            return refuse(env);
        }
        number(env, data as usize as f64)
    }
}

/// copy(address, bytes): an ArrayBuffer with a copy of memory.
unsafe extern "C" fn copy(env: Env, info: Info) -> Value {
    unsafe {
        let Values { argv, argc, .. } = values(env, info);
        let (mut from, mut length) = (0.0, 0.0);
        if argc != 2
            || napi_get_value_double(env, argv[0], &mut from) != 0
            || napi_get_value_double(env, argv[1], &mut length) != 0
        {
            return refuse(env);
        }
        let (mut data, mut out) = (core::ptr::null_mut(), core::ptr::null_mut());
        if napi_create_arraybuffer(env, length as usize, &mut data, &mut out) != 0 {
            return refuse(env);
        }
        core::ptr::copy_nonoverlapping(from as usize as *const u8, data.cast(), length as usize);
        out
    }
}

// ---- What is open
//
// Node.js does not run finalizers when a thread or the program ends, so the
// add-on frees what is still open then. It also tells the garbage collector
// how much memory each small JavaScript object stands for.

#[derive(Clone, Copy, PartialEq)]
enum Kind {
    Engine,
    SmallBody,
}

struct Open {
    kind: Kind,
    bytes: i64,
}

/// What one Node.js thread has opened, by address.
type Opened = RefCell<HashMap<usize, Open>>;

unsafe fn free(kind: Kind, address: usize) {
    unsafe {
        match kind {
            Kind::Engine => astroeph::aeph_close(address as *mut _),
            Kind::SmallBody => astroeph::aeph_small_body_close(address as *mut _),
        }
    }
}

unsafe extern "C" fn free_all(opened: *mut c_void) {
    let opened = unsafe { Box::from_raw(opened.cast::<Opened>()) };
    for (address, open) in opened.into_inner() {
        unsafe { free(open.kind, address) };
    }
}

/// Returns all memory counted so far, by every add-on of this thread.
unsafe fn count_memory(env: Env, change: i64) -> f64 {
    let mut total = 0;
    unsafe { napi_adjust_external_memory(env, change, &mut total) };
    total as f64
}

/// took(kind, handle, bytes): an engine (0) or small body (1) was opened, or
/// has grown. Returns what count_memory returns.
unsafe extern "C" fn took(env: Env, info: Info) -> Value {
    unsafe {
        let opened = &*values(env, info).data.cast::<Opened>();
        call(env, info, 3, |a| {
            let kind = if a.int(0) == 0 {
                Kind::Engine
            } else {
                Kind::SmallBody
            };
            let bytes = a.float(2) as i64;
            let mut opened = opened.borrow_mut();
            let open = opened.entry(a.size(1)).or_insert(Open { kind, bytes: 0 });
            open.bytes += bytes;
            count_memory(env, bytes)
        })
    }
}

/// Frees what is open at the address, and nothing if it is closed already.
unsafe fn close(env: Env, info: Info, kind: Kind) -> Value {
    unsafe {
        let opened = &*values(env, info).data.cast::<Opened>();
        call(env, info, 1, |a| {
            let address = a.size(0);
            let mut opened = opened.borrow_mut();
            if opened.get(&address).is_some_and(|open| open.kind == kind)
                && let Some(open) = opened.remove(&address)
            {
                free(kind, address);
                count_memory(env, -open.bytes);
            }
            0.0
        })
    }
}

unsafe extern "C" fn close_engine(env: Env, info: Info) -> Value {
    unsafe { close(env, info, Kind::Engine) }
}

unsafe extern "C" fn close_small_body(env: Env, info: Info) -> Value {
    unsafe { close(env, info, Kind::SmallBody) }
}

#[unsafe(no_mangle)]
pub extern "C" fn node_api_module_get_api_version_v1() -> i32 {
    8
}

/// Called by Node.js once for each thread that loads the add-on.
///
/// # Safety
///
/// Only for Node.js, when it loads the add-on.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn napi_register_module_v1(env: Env, exports: Value) -> Value {
    let opened = Box::into_raw(Box::new(Opened::default())).cast::<c_void>();
    if unsafe { napi_add_env_cleanup_hook(env, free_all, opened) } != 0 {
        return unsafe { refuse(env) };
    }
    // The closing functions here replace the generated ones.
    let own: [(&CStr, Callback); 5] = [
        (c"address", address),
        (c"copy", copy),
        (c"took", took),
        (c"aeph_close", close_engine),
        (c"aeph_small_body_close", close_small_body),
    ];
    for (name, callback) in generated::FUNCTIONS.iter().chain(&own) {
        let mut function = core::ptr::null_mut();
        unsafe {
            let status = napi_create_function(
                env,
                name.as_ptr(),
                name.to_bytes().len(),
                *callback,
                opened,
                &mut function,
            );
            if status != 0 || napi_set_named_property(env, exports, name.as_ptr(), function) != 0 {
                return refuse(env);
            }
        }
    }
    exports
}
