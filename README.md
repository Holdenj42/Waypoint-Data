# Waypoint Data

Static research library based on the search-first mockup. Serve the repository root using a static HTTP server (e.g. `python3 -m http.server 8000`). For Vercel, import as a separate project with Framework Preset Other, no build command, output directory `.`. Do not change the original journal deployment.

Add published insights to `content/insights.json`. Each entry has title, excerpt, content, date, readTime, tags, author and type. Search indexes these fields in the browser. Research and dataset sections are empty until actual publications are available. No AI or newsletter backend is configured. The logo is an inline SVG approximation of the mockup brand.
