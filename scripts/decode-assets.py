#!/usr/bin/env python3
"""Decode base64-encoded binary assets under public/ before Vite builds."""
import base64
from pathlib import Path

PUBLIC_DIR = Path(__file__).resolve().parent.parent / "public"

decoded = 0
for b64_path in sorted(PUBLIC_DIR.rglob("*.b64")):
    target_path = b64_path.with_suffix("")
    raw = base64.b64decode(b64_path.read_text(encoding="ascii"))
    target_path.write_bytes(raw)
    b64_path.unlink()
    decoded += 1
    print(f"Decoded {b64_path.relative_to(PUBLIC_DIR)} -> {target_path.relative_to(PUBLIC_DIR)} ({len(raw)} bytes)")

print(f"Total decoded: {decoded}")
