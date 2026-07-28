#!/usr/bin/env python3
"""Inline app.js and the two font files into template.html, producing dist/formula-animacao.html."""
import base64
from pathlib import Path

HERE = Path(__file__).parent

def main():
    html = (HERE / "template.html").read_text(encoding="utf-8")
    app_js = (HERE / "app.js").read_text(encoding="utf-8")
    jbmono_b64 = base64.b64encode((HERE / "fonts" / "jbmono.woff2").read_bytes()).decode("ascii")
    pubsans_b64 = base64.b64encode((HERE / "fonts" / "pubsans.woff2").read_bytes()).decode("ascii")

    html = html.replace("__APP_JS__", app_js)
    html = html.replace("__JBMONO_B64__", jbmono_b64)
    html = html.replace("__PUBSANS_B64__", pubsans_b64)

    out = HERE / "dist" / "formula-animacao.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(f"wrote {out} ({len(html.encode('utf-8'))} bytes)")

if __name__ == "__main__":
    main()
