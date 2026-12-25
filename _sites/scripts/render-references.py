"""Generate website reference JSON and HTML from referenzen/*.md."""
from html import escape
from pathlib import Path
import json
import re

repository = Path(__file__).resolve().parents[2]
references = []
entries = []

def inline(text):
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escape(text))

for source in sorted((repository / "referenzen").glob("*.md")):
    if source.name.lower() == "readme.md":
        continue
    content = source.read_text().strip()
    title_line, body = content.split("\n", 1)
    if not title_line.startswith("# "):
        raise ValueError(f"{source.name} needs a page heading.")
    title = title_line[2:].strip()
    blocks = [block.strip() for block in body.split("\n\n") if block.strip()]
    meta = ""
    if blocks and blocks[0].startswith("**") and blocks[0].endswith("**"):
        meta = blocks.pop(0)[2:-2]
    role = ""
    if blocks and blocks[0].startswith("### "):
        role = blocks.pop(0)[4:].strip()
    organisation, separator, period = meta.partition(" · ")
    reference = {
        "id": source.stem,
        "title": title,
        "organisation": organisation,
        "period": period,
        "role": role,
        "description": "\n\n".join(blocks),
    }
    references.append(reference)
    lines = ['<article class="reference-entry">']
    if meta:
        lines.append('  <p class="reference-meta">' + escape(meta) + '</p>')
    lines.append('  <h2>' + escape(title) + '</h2>')
    if role:
        lines.append('  <h3>' + inline(role) + '</h3>')
    for block in blocks:
        if all(line.startswith("- ") for line in block.splitlines()):
            items = "".join("<li>" + inline(line[2:]) + "</li>" for line in block.splitlines())
            lines.append("  <ul>" + items + "</ul>")
        else:
            lines.append("  <p>" + inline(" ".join(block.splitlines())) + "</p>")
    lines.append("</article>")
    entries.append("\n".join(lines))

output = repository / "website/content/referenzen.json"
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(json.dumps({"references": references}, ensure_ascii=False, indent=2) + "\n")
page = repository / "website/dist/referenzen.html"
content = page.read_text()
start_marker = "<!-- references:start -->"
end_marker = "<!-- references:end -->"
start = content.index(start_marker) + len(start_marker)
end = content.index(end_marker, start)
page.write_text(content[:start] + "\n" + "\n".join(entries) + "\n" + content[end:])
print(f"Rendered {len(references)} references from referenzen/*.md into JSON and HTML.")
