import sys, markdown, re, os
src, out = sys.argv[1], sys.argv[2]
base = os.path.dirname(os.path.abspath(src))
md = open(src, encoding="utf-8").read()
lines = md.split("\n"); fixed = []
import re as _re
for k, l in enumerate(lines):
    m = _re.match(r"^( *)([-*]|\d+\.) ", l)
    if m:
        ind = len(m.group(1)); l = " " * (ind * 2) + l[ind:]
        prev = fixed[-1] if fixed else ""
        if prev.strip() and not _re.match(r"^ *([-*]|\d+\.) ", prev) and not prev.startswith("|"):
            fixed.append("")
    fixed.append(l)
md = "\n".join(fixed)
html = markdown.markdown(md, extensions=["tables", "sane_lists"])
html = re.sub(r'src="(?!/|http)([^"]+)"', lambda m: 'src="file://' + os.path.join(base, m.group(1)) + '"', html)
css = """
@page { size: A4; margin: 18mm 16mm; }
body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; font-size: 10.5pt; line-height: 1.45; color: #111; }
h1 { font-size: 20pt; margin: 0 0 4pt; } h2 { font-size: 14.5pt; margin-top: 18pt; border-bottom: 1px solid #999; padding-bottom: 2pt; page-break-after: avoid; }
h3 { font-size: 12pt; margin-top: 12pt; page-break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0 10pt; font-size: 9.5pt; page-break-inside: auto; }
th, td { border: 1px solid #888; padding: 3pt 5pt; vertical-align: top; text-align: left; } th { background: #eee; }
tr { page-break-inside: avoid; }
td img { width: 100%; height: auto; display: block; }
img { max-width: 100%; }
blockquote { border-left: 3px solid #555; margin: 8pt 0; padding: 4pt 10pt; background: #f4f4f4; }
code { font-size: 9pt; } hr { border: 0; border-top: 1px solid #bbb; margin: 14pt 0; }
em { color: #333; }
.cover { text-align: center; page-break-after: always; padding-top: 8mm; font-family: Helvetica, Arial, sans-serif; }
.cover p { margin: 0; }
.c-uni { font-size: 15pt; font-weight: bold; margin-bottom: 8pt !important; }
.c-fac { font-size: 11pt; line-height: 1.6; }
.c-course { font-size: 12pt; font-weight: bold; margin-top: 18pt !important; }
.c-term { font-size: 11pt; margin-top: 3pt !important; }
.c-title { font-size: 21pt; line-height: 1.3; margin: 26pt 0 14pt; border: 0; }
.c-ms { font-size: 14pt; font-weight: bold; }
.c-team { font-size: 12.5pt; font-weight: bold; margin: 24pt 0 22pt !important; }
.c-table { width: 100%; font-size: 10.5pt; }
.c-table th { background: #000; color: #fff; text-align: center; padding: 7pt; border: 1px solid #000; }
.c-table td { text-align: center; padding: 7pt; border: 1px solid #ccc; }
.c-staff { font-size: 10.5pt; line-height: 1.8; margin-top: 26pt !important; }
"""
open(out, "w", encoding="utf-8").write(f"<!doctype html><html><head><meta charset='utf-8'><title>Brightpath MS4 report</title><style>{css}</style></head><body>{html}</body></html>")
