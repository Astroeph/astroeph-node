// Written by tools/generate.py of astroeph-c: do not edit.

use super::{Args, Env, Info, Value, call};

unsafe extern "C" fn aeph_alloc(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            astroeph::aeph_alloc(a.size(0)) as usize as f64
        })
    }
}

unsafe extern "C" fn aeph_free(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            astroeph::aeph_free(a.pointer(0));
            0.0
        })
    }
}

unsafe extern "C" fn aeph_last_error(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_last_error(a.pointer(0), a.size(1)))
        })
    }
}

unsafe extern "C" fn aeph_version(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_version(a.pointer(0), a.size(1)))
        })
    }
}

unsafe extern "C" fn aeph_interface(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 0, |_: &Args| {
            f64::from(astroeph::aeph_interface())
        })
    }
}

unsafe extern "C" fn aeph_load_built_in(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            f64::from(astroeph::aeph_load_built_in(a.pointer(0)))
        })
    }
}

unsafe extern "C" fn aeph_load_file(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_load_file(a.pointer(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_load_bytes(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_load_bytes(
                a.pointer(0),
                a.size(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_add_file(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_add_file(a.pointer(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_add_bytes(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_add_bytes(
                a.pointer(0),
                a.pointer(1),
                a.size(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_close(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            astroeph::aeph_close(a.pointer(0));
            0.0
        })
    }
}

unsafe extern "C" fn aeph_set_fixed_delta_t(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_set_fixed_delta_t(a.pointer(0), a.float(1)))
        })
    }
}

unsafe extern "C" fn aeph_set_tidal_acceleration(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_set_tidal_acceleration(
                a.pointer(0),
                a.float(1),
            ))
        })
    }
}

unsafe extern "C" fn aeph_reset_delta_t(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            f64::from(astroeph::aeph_reset_delta_t(a.pointer(0)))
        })
    }
}

unsafe extern "C" fn aeph_get_delta_t(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_get_delta_t(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_prepare(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_prepare(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_coverage(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_coverage(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_from_utc(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_time_from_utc(
                a.int(0),
                a.int(1),
                a.int(2),
                a.int(3),
                a.int(4),
                a.float(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_from_local(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_time_from_local(
                a.int(0),
                a.int(1),
                a.int(2),
                a.int(3),
                a.int(4),
                a.float(5),
                a.float(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_from_calendar(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 9, |a: &Args| {
            f64::from(astroeph::aeph_time_from_calendar(
                a.int(0),
                a.int(1),
                a.int(2),
                a.int(3),
                a.int(4),
                a.int(5),
                a.float(6),
                a.int(7),
                a.pointer(8),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_from_jd(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_time_from_jd(
                a.int(0),
                a.float(1),
                a.float(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_add_seconds(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_time_add_seconds(
                a.pointer(0),
                a.float(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_to_utc(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_time_to_utc(a.pointer(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_time_to_local(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_time_to_local(
                a.pointer(0),
                a.float(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_to_calendar(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_time_to_calendar(
                a.pointer(0),
                a.int(1),
                a.int(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_time_to_jd(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_time_to_jd(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_date_to_jd(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_date_to_jd(
                a.int(0),
                a.int(1),
                a.int(2),
                a.int(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_jd_to_date(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_jd_to_date(
                a.float(0),
                a.float(1),
                a.int(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_positions(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_positions(
                a.pointer(0),
                a.pointer(1),
                a.size(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_position(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_get_position(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_observe(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_observe(
                a.pointer(0),
                a.int(1),
                a.int(2),
                a.pointer(3),
                a.int(4),
                a.int(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_observe_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_observe_at(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.int(4),
                a.int(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_heliocentric_longitude(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_heliocentric_longitude(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_appearance(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_get_appearance(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_orbit(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_get_orbit(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_houses(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_get_houses(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_house_speeds(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_get_house_speeds(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_house_of(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_house_of(
                a.pointer(0),
                a.float(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_house_position(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_house_position(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.int(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_gauquelin_sector(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_gauquelin_sector(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_ayanamsha(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_get_ayanamsha(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_sidereal_time(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_sidereal_time(
                a.pointer(0),
                a.pointer(1),
                a.float(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_equation_of_time(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_equation_of_time(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_star_count(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 0, |_: &Args| {
            f64::from(astroeph::aeph_star_count())
        })
    }
}

unsafe extern "C" fn aeph_star_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_star_at(a.int(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_find_star(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_find_star(a.pointer(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_get_constellation(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_get_constellation(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_find_constellation(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_find_constellation(
                a.float(0),
                a.float(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_star_position(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_star_position(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_small_body_open(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_small_body_open(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_small_body_close(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 1, |a: &Args| {
            astroeph::aeph_small_body_close(a.pointer(0));
            0.0
        })
    }
}

unsafe extern "C" fn aeph_small_body_position(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_small_body_position(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_body_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_body_name(a.int(0), a.pointer(1), a.size(2)))
        })
    }
}

unsafe extern "C" fn aeph_body_from_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_body_from_name(a.pointer(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_house_system_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_house_system_name(
                a.int(0),
                a.pointer(1),
                a.size(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_house_system_from_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_house_system_from_name(
                a.pointer(0),
                a.pointer(1),
            ))
        })
    }
}

unsafe extern "C" fn aeph_ayanamsha_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_ayanamsha_name(
                a.int(0),
                a.pointer(1),
                a.size(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_ayanamsha_from_name(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_ayanamsha_from_name(
                a.pointer(0),
                a.pointer(1),
            ))
        })
    }
}

unsafe extern "C" fn aeph_ingresses(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_ingresses(
                a.pointer(0),
                a.int(1),
                a.float(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_longitude_crossings(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_longitude_crossings(
                a.pointer(0),
                a.int(1),
                a.float(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_heliocentric_crossings(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_heliocentric_crossings(
                a.pointer(0),
                a.int(1),
                a.float(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_aspects(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_aspects(
                a.pointer(0),
                a.int(1),
                a.int(2),
                a.float(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_all_aspects(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 9, |a: &Args| {
            f64::from(astroeph::aeph_all_aspects(
                a.pointer(0),
                a.pointer(1),
                a.size(2),
                a.pointer(3),
                a.size(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
                a.pointer(8),
            ))
        })
    }
}

unsafe extern "C" fn aeph_moon_phases(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_moon_phases(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_seasons(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_seasons(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_stations(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_stations(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_closest_and_farthest(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_closest_and_farthest(
                a.pointer(0),
                a.int(1),
                a.int(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_node_crossings(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_node_crossings(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_latitude_extremes(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_latitude_extremes(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_twilight_options(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 2, |a: &Args| {
            f64::from(astroeph::aeph_twilight_options(a.int(0), a.pointer(1)))
        })
    }
}

unsafe extern "C" fn aeph_next_rise_set(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_next_rise_set(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.int(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_rise_set(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 9, |a: &Args| {
            f64::from(astroeph::aeph_rise_set(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
                a.pointer(8),
            ))
        })
    }
}

unsafe extern "C" fn aeph_altitude_azimuth(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_altitude_azimuth(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_solar_eclipses(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_solar_eclipses(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_solar_eclipses_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_solar_eclipses_at(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_solar_eclipse_view(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_get_solar_eclipse_view(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_solar_eclipse_center(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_solar_eclipse_center(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_solar_eclipse_limits(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 3, |a: &Args| {
            f64::from(astroeph::aeph_solar_eclipse_limits(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
            ))
        })
    }
}

unsafe extern "C" fn aeph_lunar_eclipses(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_lunar_eclipses(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_lunar_eclipses_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_lunar_eclipses_at(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.pointer(3),
                a.int(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_lunar_eclipse_view(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 4, |a: &Args| {
            f64::from(astroeph::aeph_get_lunar_eclipse_view(
                a.pointer(0),
                a.pointer(1),
                a.int(2),
                a.pointer(3),
            ))
        })
    }
}

unsafe extern "C" fn aeph_occultations(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_occultations(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_occultations_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 8, |a: &Args| {
            f64::from(astroeph::aeph_occultations_at(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
                a.pointer(7),
            ))
        })
    }
}

unsafe extern "C" fn aeph_transits(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 6, |a: &Args| {
            f64::from(astroeph::aeph_transits(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
            ))
        })
    }
}

unsafe extern "C" fn aeph_transits_at(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 7, |a: &Args| {
            f64::from(astroeph::aeph_transits_at(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.pointer(6),
            ))
        })
    }
}

unsafe extern "C" fn aeph_heliacal_events(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 9, |a: &Args| {
            f64::from(astroeph::aeph_heliacal_events(
                a.pointer(0),
                a.int(1),
                a.pointer(2),
                a.pointer(3),
                a.pointer(4),
                a.pointer(5),
                a.float(6),
                a.pointer(7),
                a.pointer(8),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_crescent(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_get_crescent(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
            ))
        })
    }
}

unsafe extern "C" fn aeph_get_crescent_odeh(env: Env, info: Info) -> Value {
    unsafe {
        call(env, info, 5, |a: &Args| {
            f64::from(astroeph::aeph_get_crescent_odeh(
                a.pointer(0),
                a.pointer(1),
                a.pointer(2),
                a.int(3),
                a.pointer(4),
            ))
        })
    }
}

type Function = unsafe extern "C" fn(Env, Info) -> Value;

pub static FUNCTIONS: [(&core::ffi::CStr, Function); 88] = [
    (c"aeph_alloc", aeph_alloc),
    (c"aeph_free", aeph_free),
    (c"aeph_last_error", aeph_last_error),
    (c"aeph_version", aeph_version),
    (c"aeph_interface", aeph_interface),
    (c"aeph_load_built_in", aeph_load_built_in),
    (c"aeph_load_file", aeph_load_file),
    (c"aeph_load_bytes", aeph_load_bytes),
    (c"aeph_add_file", aeph_add_file),
    (c"aeph_add_bytes", aeph_add_bytes),
    (c"aeph_close", aeph_close),
    (c"aeph_set_fixed_delta_t", aeph_set_fixed_delta_t),
    (c"aeph_set_tidal_acceleration", aeph_set_tidal_acceleration),
    (c"aeph_reset_delta_t", aeph_reset_delta_t),
    (c"aeph_get_delta_t", aeph_get_delta_t),
    (c"aeph_prepare", aeph_prepare),
    (c"aeph_coverage", aeph_coverage),
    (c"aeph_time_from_utc", aeph_time_from_utc),
    (c"aeph_time_from_local", aeph_time_from_local),
    (c"aeph_time_from_calendar", aeph_time_from_calendar),
    (c"aeph_time_from_jd", aeph_time_from_jd),
    (c"aeph_time_add_seconds", aeph_time_add_seconds),
    (c"aeph_time_to_utc", aeph_time_to_utc),
    (c"aeph_time_to_local", aeph_time_to_local),
    (c"aeph_time_to_calendar", aeph_time_to_calendar),
    (c"aeph_time_to_jd", aeph_time_to_jd),
    (c"aeph_date_to_jd", aeph_date_to_jd),
    (c"aeph_jd_to_date", aeph_jd_to_date),
    (c"aeph_positions", aeph_positions),
    (c"aeph_get_position", aeph_get_position),
    (c"aeph_observe", aeph_observe),
    (c"aeph_observe_at", aeph_observe_at),
    (c"aeph_heliocentric_longitude", aeph_heliocentric_longitude),
    (c"aeph_get_appearance", aeph_get_appearance),
    (c"aeph_get_orbit", aeph_get_orbit),
    (c"aeph_get_houses", aeph_get_houses),
    (c"aeph_get_house_speeds", aeph_get_house_speeds),
    (c"aeph_house_of", aeph_house_of),
    (c"aeph_house_position", aeph_house_position),
    (c"aeph_gauquelin_sector", aeph_gauquelin_sector),
    (c"aeph_get_ayanamsha", aeph_get_ayanamsha),
    (c"aeph_sidereal_time", aeph_sidereal_time),
    (c"aeph_equation_of_time", aeph_equation_of_time),
    (c"aeph_star_count", aeph_star_count),
    (c"aeph_star_at", aeph_star_at),
    (c"aeph_find_star", aeph_find_star),
    (c"aeph_get_constellation", aeph_get_constellation),
    (c"aeph_find_constellation", aeph_find_constellation),
    (c"aeph_star_position", aeph_star_position),
    (c"aeph_small_body_open", aeph_small_body_open),
    (c"aeph_small_body_close", aeph_small_body_close),
    (c"aeph_small_body_position", aeph_small_body_position),
    (c"aeph_body_name", aeph_body_name),
    (c"aeph_body_from_name", aeph_body_from_name),
    (c"aeph_house_system_name", aeph_house_system_name),
    (c"aeph_house_system_from_name", aeph_house_system_from_name),
    (c"aeph_ayanamsha_name", aeph_ayanamsha_name),
    (c"aeph_ayanamsha_from_name", aeph_ayanamsha_from_name),
    (c"aeph_ingresses", aeph_ingresses),
    (c"aeph_longitude_crossings", aeph_longitude_crossings),
    (c"aeph_heliocentric_crossings", aeph_heliocentric_crossings),
    (c"aeph_aspects", aeph_aspects),
    (c"aeph_all_aspects", aeph_all_aspects),
    (c"aeph_moon_phases", aeph_moon_phases),
    (c"aeph_seasons", aeph_seasons),
    (c"aeph_stations", aeph_stations),
    (c"aeph_closest_and_farthest", aeph_closest_and_farthest),
    (c"aeph_node_crossings", aeph_node_crossings),
    (c"aeph_latitude_extremes", aeph_latitude_extremes),
    (c"aeph_twilight_options", aeph_twilight_options),
    (c"aeph_next_rise_set", aeph_next_rise_set),
    (c"aeph_rise_set", aeph_rise_set),
    (c"aeph_altitude_azimuth", aeph_altitude_azimuth),
    (c"aeph_solar_eclipses", aeph_solar_eclipses),
    (c"aeph_solar_eclipses_at", aeph_solar_eclipses_at),
    (c"aeph_get_solar_eclipse_view", aeph_get_solar_eclipse_view),
    (c"aeph_solar_eclipse_center", aeph_solar_eclipse_center),
    (c"aeph_solar_eclipse_limits", aeph_solar_eclipse_limits),
    (c"aeph_lunar_eclipses", aeph_lunar_eclipses),
    (c"aeph_lunar_eclipses_at", aeph_lunar_eclipses_at),
    (c"aeph_get_lunar_eclipse_view", aeph_get_lunar_eclipse_view),
    (c"aeph_occultations", aeph_occultations),
    (c"aeph_occultations_at", aeph_occultations_at),
    (c"aeph_transits", aeph_transits),
    (c"aeph_transits_at", aeph_transits_at),
    (c"aeph_heliacal_events", aeph_heliacal_events),
    (c"aeph_get_crescent", aeph_get_crescent),
    (c"aeph_get_crescent_odeh", aeph_get_crescent_odeh),
];
