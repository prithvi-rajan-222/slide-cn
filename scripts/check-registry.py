#!/usr/bin/env python3
"""Check that every import in a registry item's files is covered by the item.

Run from the repo root: python3 scripts/check-registry.py
Exits non-zero if an item would not compile when installed on its own.
"""
import json, re, sys, os

reg = json.load(open("registry.json"))
items = {i["name"]: i for i in reg["items"]}
own_file = {}
for i in reg["items"]:
    for f in i.get("files", []):
        own_file.setdefault(f["path"], []).append(i["name"])

# shadcn primitives: import path -> registry name
SHADCN = {"@/hooks/use-mobile": "use-mobile"}
ALWAYS = {"react", "react-dom", "@/lib/utils"}
problems = 0

def pkg(spec):
    parts = spec.split("/")
    return "/".join(parts[:2]) if spec.startswith("@") else parts[0]

def closure(name, seen=None):
    seen = seen or set()
    if name in seen or name not in items: return seen
    seen.add(name)
    for d in items[name].get("registryDependencies") or []:
        m = re.match(r"https://slide-cn\.com/r/(.+)\.json", d)
        closure(m.group(1) if m else d, seen)
    return seen

for it in reg["items"]:
    files = [f["path"] for f in it.get("files", [])]
    if not files: continue
    deps = set(it.get("dependencies") or [])
    regdeps = it.get("registryDependencies") or []
    reach = set()
    for d in regdeps:
        m = re.match(r"https://slide-cn\.com/r/(.+)\.json", d)
        reach |= closure(m.group(1)) if m else {d}
    reach_files = {f["path"] for n in reach if n in items for f in items[n].get("files", [])}
    used_pkgs = set()
    for path in files:
        if not os.path.exists(path):
            print(f"[{it['name']}] missing file {path}"); problems += 1; continue
        src = open(path).read()
        for spec in re.findall(r"""(?:from|import)\s*\(?\s*["']([^"']+)["']""", src):
            if spec in ALWAYS or spec.startswith("."): continue
            if spec.startswith("@/components/ui/slide-cn/"):
                target = "components/ui/slide-cn/" + spec.split("slide-cn/")[1]
                cand = [target + ext for ext in (".tsx", ".ts")]
                if not any(c in files or c in reach_files for c in cand):
                    print(f"[{it['name']}] {path} imports {spec}, not in this item or its registryDependencies"); problems += 1
            elif spec.startswith("@/components/ui/"):
                n = spec.rsplit("/", 1)[1]
                if n not in reach: print(f"[{it['name']}] {path} needs registryDependency '{n}'"); problems += 1
            elif spec in SHADCN:
                if SHADCN[spec] not in reach: print(f"[{it['name']}] {path} needs registryDependency '{SHADCN[spec]}'"); problems += 1
            elif spec.startswith("@/"):
                print(f"[{it['name']}] {path} imports site-only module {spec}"); problems += 1
            else:
                used_pkgs.add(pkg(spec))
                if pkg(spec) not in {pkg(d.split("@")[0] if not d.startswith("@") else d) for d in deps} and pkg(spec) not in deps:
                    print(f"[{it['name']}] {path} needs dependency '{pkg(spec)}'"); problems += 1
    for d in deps:
        if d.startswith("@types/"): continue
        if pkg(d) not in used_pkgs: print(f"[{it['name']}] dependency '{d}' is declared but not imported (ok if intentional)")

print("registry check:", "OK" if not problems else f"{problems} problem(s)")
sys.exit(1 if problems else 0)
