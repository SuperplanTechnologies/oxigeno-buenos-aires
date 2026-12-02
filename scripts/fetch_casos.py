"""
Parse 15 real Google Street View URLs provided by the user, download their
900x600 Street View thumbnails into public/casos/, and generate metadata JSON.
"""
import json
import math
import os
import re
import urllib.parse
import urllib.request

RAW_URLS = [
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6044426,-58.3794091,25a,90y,263.14h,100.4t/data=!3m7!1e1!3m5!1sF3V4H5Ev1mr2GMVGMiSQNw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-10.403690006181662%26panoid%3DF3V4H5Ev1mr2GMVGMiSQNw%26yaw%3D263.14209188050705!7i13312!8i6656!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6044426,-58.3794091,25a,90y,65.83h,98.23t/data=!3m7!1e1!3m5!1sF3V4H5Ev1mr2GMVGMiSQNw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-8.23211313743252%26panoid%3DF3V4H5Ev1mr2GMVGMiSQNw%26yaw%3D65.83398089937869!7i13312!8i6656!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6041617,-58.379423,24a,75y,55.42h,102.46t/data=!3m7!1e1!3m5!1sTKxwS_CwJAhCsh8B7awdtQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-12.460080788227643%26panoid%3DTKxwS_CwJAhCsh8B7awdtQ%26yaw%3D55.42378316446034!7i13312!8i6656!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6032086,-58.3794899,23a,75y,71.37h,95.92t/data=!3m7!1e1!3m5!1s68h3nuZUcY0tPBmiRulIRw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-5.9222161607317645%26panoid%3D68h3nuZUcY0tPBmiRulIRw%26yaw%3D71.36545906542601!7i16384!8i8192!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6032086,-58.3794899,23a,90y,249.04h,106.3t/data=!3m7!1e1!3m5!1s68h3nuZUcY0tPBmiRulIRw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-16.29640647025711%26panoid%3D68h3nuZUcY0tPBmiRulIRw%26yaw%3D249.03545285188974!7i16384!8i8192!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Manuka+Mercado+%26+Cafe/@-34.6022044,-58.3795514,21a,75y,54.66h,99.93t/data=!3m7!1e1!3m5!1skt0l8JWKjGwA7ydfxORYwA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-9.926307758817785%26panoid%3Dkt0l8JWKjGwA7ydfxORYwA%26yaw%3D54.66447212070281!7i16384!8i8192!4m6!3m5!1s0x95bccacec53a9663:0x4a2c49174b0d6d9d!8m2!3d-34.6025903!4d-58.3794613!16s%2Fg%2F11vhqf8w2g?entry=ttu",
    "https://www.google.com/maps/place/Visto+In+Italy/@-34.6009437,-58.3796119,19a,90y,59.05h,102.13t/data=!3m7!1e1!3m5!1sXjum05nr28ffKP5UDJ6hIw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-12.127727040054396%26panoid%3DXjum05nr28ffKP5UDJ6hIw%26yaw%3D59.046833693147384!7i16384!8i8192!4m6!3m5!1s0x95bccac9234ec3dd:0x7b85633dfcdf7ff3!8m2!3d-34.600878!4d-58.3795636!16s%2Fg%2F11n34sqlxq?entry=ttu",
    "https://www.google.com/maps/place/NEGRO+Cueva+de+caf%C3%A9/@-34.5999243,-58.379683,18a,75y,280.12h,90.86t/data=!3m7!1e1!3m5!1sn-AE7aDuDH5SeBlIQiovMg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-0.8567780638366855%26panoid%3Dn-AE7aDuDH5SeBlIQiovMg%26yaw%3D280.12139568032734!7i16384!8i8192!4m6!3m5!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!8m2!3d-34.600878!4d-58.379564!16s%2Fg%2F11bywk_p03?entry=ttu",
    "https://www.google.com/maps/place/NEGRO+Cueva+de+caf%C3%A9/@-34.5998321,-58.3796893,18a,75y,278.02h,94.61t/data=!3m7!1e1!3m5!1sXnEGIomDspO1be_xugG_CA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-4.610610924876909%26panoid%3DXnEGIomDspO1be_xugG_CA%26yaw%3D278.0150564712857!7i16384!8i8192!4m6!3m5!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!8m2!3d-34.600878!4d-58.379564!16s%2Fg%2F11bywk_p03?entry=ttu",
    "https://www.google.com/maps/place/NEGRO+Cueva+de+caf%C3%A9/@-34.5989612,-58.3805915,18a,75y,5.25h,97.14t/data=!3m7!1e1!3m5!1sOcbrlQkAnWADNBq6VYNDQg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-7.139519363544949%26panoid%3DOcbrlQkAnWADNBq6VYNDQg%26yaw%3D5.253635581081132!7i16384!8i8192!4m7!3m6!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!8m2!3d-34.600878!4d-58.379564!10e5!16s%2Fg%2F11bywk_p03?entry=ttu",
    "https://www.google.com/maps/place/Colorshop/@-34.5989393,-58.3792305,18a,73.9y,177.34h,90.56t/data=!3m7!1e1!3m5!1siwACKvtJwVdAS1Zc6uioQQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-0.5633987134942515%26panoid%3DiwACKvtJwVdAS1Zc6uioQQ%26yaw%3D177.3351109316406!7i16384!8i8192!4m15!1m8!3m7!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!2sNEGRO+Cueva+de+caf%C3%A9!8m2!3d-34.600878!4d-58.379564!10e5!16s%2Fg%2F11bywk_p03!3m5!1s0x95bccb49b611a103:0x38285d538f82d310!8m2!3d-34.5990879!4d-58.3792758!16s%2Fg%2F11js_sz8lk?entry=ttu",
    "https://www.google.com/maps/place/Reparaci%C3%B3n+de+valijas+y+repuestos/@-34.5982696,-58.3768623,17a,75y,231.47h,99.73t/data=!3m7!1e1!3m5!1sRwBI0OkcHeDwk8xhcKtOvg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-9.725074527335778%26panoid%3DRwBI0OkcHeDwk8xhcKtOvg%26yaw%3D231.46779631703055!7i16384!8i8192!4m15!1m8!3m7!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!2sNEGRO+Cueva+de+caf%C3%A9!8m2!3d-34.600878!4d-58.379564!10e5!16s%2Fg%2F11bywk_p03!3m5!1s0x95bccaca245c9697:0x74e857bd6f55de2f!8m2!3d-34.5985411!4d-58.3770632!16s%2Fg%2F11bz0d3_dl?entry=ttu",
    "https://www.google.com/maps/place/Reparaci%C3%B3n+de+valijas+y+repuestos/@-34.59814,-58.3753521,16a,75y,256.44h,102.46t/data=!3m7!1e1!3m5!1saxxAYyLCc-DybdaWzSIKLg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-12.463982696361697%26panoid%3DaxxAYyLCc-DybdaWzSIKLg%26yaw%3D256.443840971002!7i16384!8i8192!4m15!1m8!3m7!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!2sNEGRO+Cueva+de+caf%C3%A9!8m2!3d-34.600878!4d-58.379564!10e5!16s%2Fg%2F11bywk_p03!3m5!1s0x95bccaca245c9697:0x74e857bd6f55de2f!8m2!3d-34.5985411!4d-58.3770632!16s%2Fg%2F11bz0d3_dl?entry=ttu",
    "https://www.google.com/maps/place/Reparaci%C3%B3n+de+valijas+y+repuestos/@-34.5993076,-58.3753396,17a,90y,251.69h,100.49t/data=!3m7!1e1!3m5!1syTMpFumi0YldoVAoaM1Z8g!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-10.49168758333964%26panoid%3DyTMpFumi0YldoVAoaM1Z8g%26yaw%3D251.68929938121065!7i16384!8i8192!4m15!1m8!3m7!1s0x95bccab61cfdc51f:0xd4ce4e44c6c59db!2sNEGRO+Cueva+de+caf%C3%A9!8m2!3d-34.600878!4d-58.379564!10e5!16s%2Fg%2F11bywk_p03!3m5!1s0x95bccaca245c9697:0x74e857bd6f55de2f!8m2!3d-34.5985411!4d-58.3770632!16s%2Fg%2F11bz0d3_dl?entry=ttu",
    "https://www.google.com/maps/place/Galer%C3%ADas+Pac%C3%ADfico/@-34.5975034,-58.3769105,17a,90y,164.99h,99.23t/data=!3m7!1e1!3m5!1sqHLBD8Rpu9UPPoZGxlHPwg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-9.226502998497267%26panoid%3DqHLBD8Rpu9UPPoZGxlHPwg%26yaw%3D164.9900246722618!7i16384!8i8192!4m7!3m6!1s0x95bccacb0b1afcaf:0x8d53a5cf4f399e9c!8m2!3d-34.5992496!4d-58.3747789!10e5!16s%2Fm%2F02rlb3t?entry=ttu",
]

os.makedirs("public/casos", exist_ok=True)
results = []

for idx, url in enumerate(RAW_URLS, 1):
    m_coord = re.search(r"@(-?\d+\.\d+),(-?\d+\.\d+),[^,]+,[^,]+,(\d+(?:\.\d+)?)h,(\d+(?:\.\d+)?)t", url)
    lat = float(m_coord.group(1)) if m_coord else -34.602
    lon = float(m_coord.group(2)) if m_coord else -58.378
    yaw = float(m_coord.group(3)) if m_coord else 0.0
    tilt = float(m_coord.group(4)) if m_coord else 90.0

    m_thumb = re.search(r"!6s(https:%2F%2Fstreetviewpixels-pa\.clients6\.google\.com[^!]+)", url)
    thumb_url = urllib.parse.unquote(m_thumb.group(1)) if m_thumb else None

    fname = f"caso-{idx:02d}.jpg"
    fpath = os.path.join("public/casos", fname)
    ok = False
    size = 0
    if thumb_url:
        try:
            req = urllib.request.Request(thumb_url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=20) as r:
                img_bytes = r.read()
            with open(fpath, "wb") as f:
                f.write(img_bytes)
            ok = True
            size = len(img_bytes)
        except Exception as e:
            print(f"Caso {idx:02d} ERR: {e}")

    # Rough street label from Microcentro lat/lon
    # Suipacha ~ -58.3795, Esmeralda ~ -58.3780, Maipu ~ -58.3768, Florida ~ -58.3754
    # Sarmiento ~ -34.6050, Corrientes ~ -34.6038, Lavalle ~ -34.6026, Tucuman ~ -34.6014, Viamonte ~ -34.6002, Cordoba ~ -34.5990, Paraguay ~ -34.5976
    def infer_loc(la, lo, yw):
        facing = "Norte" if (yw < 45 or yw >= 315) else ("Este" if yw < 135 else ("Sur" if yw < 225 else "Oeste"))
        if abs(lo - (-58.3795)) < 0.0006 and la < -34.5993:
            if la < -34.6038: return f"Suipacha entre Corrientes y Sarmiento (mirando al {facing})"
            if la < -34.6026: return f"Suipacha entre Lavalle y Corrientes (mirando al {facing})"
            if la < -34.6014: return f"Suipacha entre Tucumán y Lavalle (mirando al {facing})"
            if la < -34.6002: return f"Suipacha entre Viamonte y Tucumán (mirando al {facing})"
            return f"Suipacha entre Av. Córdoba y Viamonte (mirando al {facing})"
        if abs(la - (-34.5990)) < 0.0005:
            if lo < -58.3798: return f"Av. Córdoba entre Pellegrini y Suipacha (mirando al {facing})"
            return f"Av. Córdoba y Suipacha (mirando al {facing})"
        if abs(lo - (-58.3769)) < 0.0005:
            if la > -34.5978: return f"Paraguay y Maipú (mirando al {facing})"
            return f"Maipú entre Paraguay y Av. Córdoba (mirando al {facing})"
        if abs(lo - (-58.3754)) < 0.0005:
            if la > -34.5988: return f"Florida entre Paraguay y Av. Córdoba (mirando al {facing})"
            return f"Florida y Viamonte / Galerías Pacífico (mirando al {facing})"
        return f"Microcentro ({la:.5f}, {lo:.5f}) mirando al {facing}"

    loc = infer_loc(lat, lon, yaw)
    print(f"Caso {idx:02d}: {'OK' if ok else 'FAIL'} ({size//1024} KB) | {loc}")
    results.append({
        "id": f"C{idx:02d}",
        "num": idx,
        "location": loc,
        "lat": lat,
        "lon": lon,
        "yaw": yaw,
        "photo": f"./public/casos/{fname}",
        "streetViewUrl": url,
    })

with open("public/casos/casos.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
print(f"Saved {len(results)} casos to public/casos/casos.json")
