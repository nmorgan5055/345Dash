# CSC 3453 001 (Winter 26-27) — Instructor Dashboard

A static, single-page dashboard for running each class day of CSC 3453 Operating Systems:

- **Day list** with today highlighted, breaks, and tags for reading checks, labs, exams and due dates
- **Before class** checklist: what must be published on Canvas (with published/unpublished status at build time)
- **Plan** for the 75-minute class, **discussion points**, and follow-ups from the previous lab
- **Reading** (Canvas page, sections, read-for questions) and **lab/activity** details
- **Upcoming deadlines**, grading weights, open items, quick links
- **My notes** and checklist ticks, saved in the browser only (localStorage), not synced between devices

Open `index.html` directly or serve it with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Updating

The content is generated; do not edit `data/course.js` by hand. On the Mac:

```
cd "CanvasAPI stuff/CSC3453_001"
./.venv/bin/python dashboard_build/build_dashboard.py
cd ../345Dash && git add -A && git commit -m "Rebuild dashboard" && git push
```

- Talking points, timelines and notes live in `CSC3453_001/dashboard_build/talk_points.py`.
- Readings and read-for questions come from `reading_guides.py`; reading-check timing comes from `reading_checks.py`.
- Canvas URLs, published flags and due dates are pulled live at build time.

## Privacy

This site is public. The build never includes the Canvas API token, student names, grades, or answer keys.
A private copy **with** lab answer keys is written to `CSC3453_001/dashboard_private/` on the Mac and is not part of this repo.
