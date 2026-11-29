#!/usr/bin/env python3
# Student Names: Kani Mariyam; Kaimalova Yasmin; Tolbasy Miras
# Student IDs: 240116006; 240116073; 240116014
# Course: PED 379 — Web Programming
# Section: [Section number]
# Assignment: Midterm 2 Project
"""Copy the same source to dist for static preview/hosting (no dependencies)."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parent.parent
output = root / 'dist'
output.mkdir(exist_ok=True)
for filename in ('index.html', 'styles.css', 'app.js'):
    shutil.copy2(root / filename, output / filename)
shutil.copytree(root / 'assets', output / 'assets', dirs_exist_ok=True)
print('Static preview prepared in dist/.')
