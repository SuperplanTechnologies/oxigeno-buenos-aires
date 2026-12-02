"""
Probe OpenStreetMap (Overpass API) for real Buenos Aires Microcentro
buildings, heights, heritage/APH tags, street geometry, and trees.
"""
import json
import urllib.parse
import urllib.request

# Microcentro ~50-block polygon:
# North: Av. Cordoba (-34.5988)
# South: Av. de Mayo / Sarmiento (-34.6056)
# West:  Av. 9 de Julio / C. Pellegrini (-58.3812)
# East:  Av. L. N. Alem (-58.3702)
BBOX = (-34.6056, -58.3812, -34.5988, -58.3702)

QUERY = f"""[out:json][timeout:45];
(
  way["building"]({BBOX[0]},{BBOX[1]},{BBOX[2]},{BBOX[3]});
  relation["building"]({BBOX[0]},{BBOX[1]},{BBOX[2]},{BBOX[3]});
  node["natural"="tree"]({BBOX[0]},{BBOX[1]},{BBOX[2]},{BBOX[3]});
);
out body;
>;
out skel qt;
"""

MIRRORS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

for url in MIRRORS:
    try:
        print(f"Trying {url}...")
        data = urllib.parse.urlencode({"data": QUERY}).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers={"User-Agent": "OxigenoBuenosAires/2.0"})
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = resp.read().decode("utf-8")
        res = json.loads(raw)
        els = res.get("elements", [])
        ways = [e for e in els if e["type"] == "way" and "building" in e.get("tags", {})]
        trees = [e for e in els if e["type"] == "node" and e.get("tags", {}).get("natural") == "tree"]
        with_h = [w for w in ways if "building:levels" in w.get("tags", {}) or "height" in w.get("tags", {})]
        with_her = [w for w in ways if any(k in w.get("tags", {}) for k in ("heritage", "historic", "building:architecture", "wikidata"))]
        with_name = [w for w in ways if "name" in w.get("tags", {})]
        print(f"SUCCESS {url}: {len(ways)} buildings ({len(with_h)} w/ levels/height, {len(with_her)} w/ heritage/arch, {len(with_name)} named), {len(trees)} trees")
        with open("scripts/osm_microcentro_raw.json", "w", encoding="utf-8") as f:
            json.dump(res, f)
        print("Saved scripts/osm_microcentro_raw.json")
        break
    except Exception as exc:
        print(f"FAILED {url}: {exc}")
