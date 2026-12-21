#!/usr/bin/env python3
"""Static page check for index.html: catches the 'raw CSS printed on the page' class of bug.

Fails if tags are unbalanced, if there is more than one <style> block, if text outside
<script>/<style> looks like CSS or code, or if the removed 3D intro panel comes back by accident.
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

VOID = {"meta", "link", "br", "input", "img", "hr", "source", "area", "base", "col", "embed", "param", "track", "wbr"}
html = (Path(__file__).resolve().parents[1] / "index.html").read_text(encoding="utf-8")
errors = []


class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.raw, self.styles = [], None, 0

    def handle_starttag(self, tag, attrs):
        if tag == "style":
            self.styles += 1
        if tag in ("script", "style"):
            self.raw = tag
        if tag not in VOID:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.raw = None
        if tag in VOID:
            return
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
        else:
            errors.append(f"line {self.getpos()[0]}: unexpected </{tag}> (open: {self.stack[-3:]})")

    def handle_data(self, data):
        if self.raw:
            return
        text = data.strip()
        if not text:
            return
        if re.search(r"[.#@][A-Za-z_-][\w-]*\s*\{[^}]*:[^}]*\}|\}\s*[.#@]?[\w-]+\s*\{|function\s*\(|=>\s*\{|</?style", text):
            errors.append(f"line {self.getpos()[0]}: text on the page looks like CSS or code: {text[:80]!r}")


p = Check()
p.feed(html)
if p.stack:
    errors.append(f"tags left open at end of file: {p.stack}")
if p.styles != 1:
    errors.append(f"expected exactly 1 <style> block, found {p.styles}")
for word in ("intropanel", "dunscene.js"):
    if word in html:
        errors.append(f"'{word}' is back in index.html; the 3D intro panel was removed on purpose")
if errors:
    print("FAIL: dashboard page check")
    print("\n".join(errors[:15]))
    sys.exit(1)
print("PASS: dashboard page structure is clean (balanced tags, one style block, no stray CSS/code text).")
