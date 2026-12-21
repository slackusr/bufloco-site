#!/usr/bin/env python3
"""Regenerate the QR code in index.html (and assets/beta-qr.svg) from a URL.
Usage:  pip install segno ; python3 tools/make_qr.py https://testflight.apple.com/join/XXXXXXXX
Run from any folder in the repo: python3 tools/rigview_make_qr.py <url>"""
import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "rigview"))
import sys, io, re, segno
url = sys.argv[1] if len(sys.argv) > 1 else "https://buflo.co/rigview/#beta"
b = io.BytesIO()
segno.make(url, error="m").save(b, kind="svg", xmldecl=False, svgns=True, nl=False, scale=1, border=0,
                                dark="#04100c", light=None, omitsize=True, svgclass=None, lineclass=None)
svg = b.getvalue().decode().replace("<svg ", '<svg role="img" aria-label="QR code for the RigView beta invitation" ', 1)
html = open("index.html").read()
html = re.sub(r"<!--QR:start-->.*?<!--QR:end-->", lambda m: "<!--QR:start-->" + svg + "<!--QR:end-->", html, flags=re.S)
open("index.html", "w").write(html)
segno.make(url, error="m").save("assets/beta-qr.svg", scale=8, border=2)
print("QR now encodes", url)
