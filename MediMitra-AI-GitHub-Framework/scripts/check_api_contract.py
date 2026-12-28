#!/usr/bin/env python3
"""Basic sanity check for the draft API contract document."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "docs/api/API_CONTRACT.md"
text = path.read_text(encoding="utf-8")

required_phrases = [
    "Status: DRAFT",
    "/api/v1",
    "Contract approval checklist",
    "authentication",
]
missing = [phrase for phrase in required_phrases if phrase.lower() not in text.lower()]
if missing:
    print("API contract sanity check failed:")
    for phrase in missing:
        print(f" - Missing: {phrase}")
    sys.exit(1)

print("Draft API contract sanity check passed.")
print("This does not validate a running API or generated OpenAPI schema.")
