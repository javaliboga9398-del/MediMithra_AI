#!/usr/bin/env python3
"""Lightweight repository scaffold validation; does not test application behavior."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "AGENTS.md",
    "GEMINI.md",
    "docs/project-management/PROJECT_MEMORY.md",
    "docs/project-management/DECISIONS.md",
    "docs/api/API_CONTRACT.md",
    ".agents/rules/global-rules.md",
    ".agents/skills/project-onboarding/SKILL.md",
    "frontend/README.md",
    "backend/README.md",
    "ai-engine/README.md",
    "communication/README.md",
]

missing = [p for p in REQUIRED if not (ROOT / p).is_file()]
if missing:
    print("Missing required framework files:")
    for item in missing:
        print(f" - {item}")
    sys.exit(1)

skill_files = list((ROOT / ".agents" / "skills").glob("*/SKILL.md"))
rule_files = list((ROOT / ".agents" / "rules").glob("*.md"))
print(f"Framework structure OK: {len(skill_files)} skills, {len(rule_files)} rules.")
print("Note: this validates scaffold files only, not application correctness.")
