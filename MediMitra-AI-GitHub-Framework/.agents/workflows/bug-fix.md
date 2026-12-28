# Bug Fix Workflow

1. Reproduce the issue.
2. Capture exact error and environment safely.
3. Trace actual code and identify root cause with evidence.
4. Check related callers/contracts and regression risk.
5. Propose the smallest safe correction.
6. Add a regression test.
7. Run targeted and relevant broader tests.
8. Inspect final diff.
9. Document resolution, test evidence and residual risks.
Never conceal errors with arbitrary fallbacks or empty exception handlers.
