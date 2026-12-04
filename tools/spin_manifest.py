#!/usr/bin/env python3
"""Crea assets/360/manifest.json guardando le cartelle assets/360/<cartella-prodotto>/00.webp, 01.webp ...
Uso: python3 tools/spin_manifest.py"""
import json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent / 'assets' / '360'
root.mkdir(parents=True, exist_ok=True)
out = {}
for d in sorted(p for p in root.iterdir() if p.is_dir() and not p.name.startswith('_')):
    files = sorted(f for f in d.iterdir() if re.fullmatch(r'\d{2,3}\.(webp|jpg|jpeg|png)', f.name))
    if len(files) >= 8:
        out[d.name] = {'frames': len(files), 'ext': files[0].suffix.lstrip('.')}
        if (d / 'DEMO.txt').exists():
            out[d.name]['demo'] = True
(root / 'manifest.json').write_text(json.dumps(out, indent=1))
print('giri 360 trovati:', list(out) or 'nessuno')
