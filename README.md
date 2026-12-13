# Vietnamese-Systemware.github.io

Source of the VS Team website: <https://vietnamese-systemware.github.io/>

The site is built with [MkDocs](https://www.mkdocs.org/) and [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/). It holds the team page, the VSUART project page, and the VSUART documentation.

## Build locally

The build copies the PDF and Excel sources from the `9_docs/` folder of the [VSUART](https://github.com/Vietnamese-Systemware/VSUART) repository, so clone this repository next to `9_docs/`:

```bash
git clone --branch v1.0.0 https://github.com/Vietnamese-Systemware/VSUART.git
cd VSUART
git clone https://github.com/Vietnamese-Systemware/Vietnamese-Systemware.github.io.git web
cd web
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
mkdocs serve        # http://127.0.0.1:8000
```

`mkdocs build --strict` writes the static site to `site/`.

## Deploy

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml). The workflow checks out `9_docs/` from VSUART at the release tag set in `VSUART_REF`, checks the baud rate calculator, builds the site in strict mode, and publishes it to GitHub Pages.

## Layout

| Path | Content |
| --- | --- |
| `docs/index.md` | Team page |
| `docs/vsuart/` | VSUART project page |
| `docs/specification/`, `docs/design/`, `docs/verification/` | VSUART documentation |
| `overrides/` | Theme overrides: shared top bar, landing layout |
| `hooks/source_assets.py` | Copies the source documents into `downloads/` at build time |
