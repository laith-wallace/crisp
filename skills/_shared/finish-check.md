**Finish check.** Measure changed pages in the browser. Use a fresh private temporary directory for each run. Keep captures local and exclude secrets. Store project evidence only within scope. Never clear earlier runs.

```bash
shots=$(mktemp -d) || exit 1
printf 'Capture directory: %s\n' "$shots"
npx @laith-wallace/crisp render-check "<local url>" --width 1280,375 --shots "$shots"
```

- Exit 0: clean. Say so in the report.
- Exit 2: findings. `page-overflow-x`, `overlapping-text`, `text-cut` and `text-spills` are bugs, never style choices. Fix them and run it again, at most 3 rounds.
- Exit 3 (inconclusive), exit 1 (no URL, no Playwright, or the page did not load), or no local URL to give it: report `render-check: untested` with the reason. Never report the page as checked, and open no screenshots: an untested or inconclusive run proves nothing about the layout.

Only after exit 0 or 2, open `$shots/render-1280.png` and `$shots/render-375.png` (the directory is unique, so both are from this run) and look at them once against the taste rules. A clean exit code proves the layout holds, not that the page has taste.
