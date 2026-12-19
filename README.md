# Waypoint Data

Static research library based on the search-first mockup. Serve the repository root using a static HTTP server (e.g. `python3 -m http.server 8000`). For Vercel, import as a separate project with Framework Preset Other, no build command, output directory `.`. Do not change the original journal deployment.

Add published insights to `content/insights.json`. Each entry has title, excerpt, content, date, readTime, tags, author and type. Search indexes these fields in the browser. Research and dataset sections are empty until actual publications are available. No AI or newsletter backend is configured. The logo is an inline SVG approximation of the mockup brand.


## Publishing insights

The homepage loads `content/insights.json` at runtime and preserves shareable `#article/<title-slug>` links. For every new insight, generate a distinct on-brand 3:2 editorial image and optimize it as WebP. Add it under `assets/insights/covers/<title-slug>.webp` and supply metadata:

```json
"cover": {
  "src": "assets/insights/covers/<title-slug>.webp",
  "alt": "A concise description of the editorial artwork",
  "conceptualMap": false
}
```

Set `conceptualMap` true if the cover resembles a geographical map or route but is conceptual rather than measured. Keep the article body, `blocks`, source references, and interactive SVGs distinct from the editorial cover. Older articles without covers fall back to their first valid research figure, or the Waypoint terrain image.

Do not embed the article collection in `index.html`. Keep the existing Tag Manager and GA4 measurement block and `insight_view` event intact; GA4 events are sent directly to the configured property, so avoid adding duplicate GA4 configuration in GTM.
