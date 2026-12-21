#!/usr/bin/env python3
"""Syntax-check every inline JavaScript block in the dashboard with Node.js."""
import re
import subprocess
from pathlib import Path

html=(Path(__file__).resolve().parents[1]/"index.html").read_text(encoding="utf-8")
blocks=re.findall(r"<script(?:\s[^>]*)?>(.*?)</script\s*>",html,re.I|re.S)
if not blocks:
    raise SystemExit("FAIL: no inline JavaScript blocks found")
for index,source in enumerate(blocks,1):
    result=subprocess.run(["node","--check","-"],input=source,text=True,capture_output=True)
    if result.returncode:
        print(f"FAIL: inline script {index}\n{result.stderr}")
        raise SystemExit(result.returncode)
print(f"PASS: {len(blocks)} inline JavaScript block(s) parse successfully.")
