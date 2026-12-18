"""Dev-time check (PyYAML is NOT a dependency of the tool): compare tools/lib/yaml-subset.cjs
against PyYAML on every cached reference YAML. Usage: python -I tools/dev/compare-yaml.py <parsed.json> <cache-dir>"""
import json, sys, pathlib, yaml
parsed = json.load(open(sys.argv[1], encoding='utf8'))
cache = pathlib.Path(sys.argv[2])
def canon(v):
    if isinstance(v, bool): return v
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, dict): return {str(k): canon(x) for k, x in v.items()}
    if isinstance(v, list): return [canon(x) for x in v]
    if v is None: return None
    return str(v)
bad = []
for rel, mine in parsed.items():
    f = next(cache.glob('*/content/en-us/' + rel))
    theirs = yaml.safe_load(f.read_text(encoding='utf8'))
    a, b = canon(mine), canon(theirs)
    if a != b: bad.append(rel)
print(f"compared={len(parsed)} mismatches={len(bad)}")
for r in bad[:15]: print(' ', r)
