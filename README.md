# Sam Akeyo — personal website

Static GitHub Pages website at https://samakeyo.github.io/. Public pages: Home, Experience, Library, Personal. Library embeds the published Notion reading archive using its official iframe URL, with an external fallback link: https://samakeyo.notion.site/Sam-s-book-notes-579dcb5d4a4b4c3baa6ae3f6e52429d9. Personal includes playlists and photography. Only actual user-approved content should be added. Writing, Projects and Now are deferred; earlier versions remain in Git history. Homepage uses the public GitHub avatar. Preview locally with `python3 -m http.server 8000`.

## Visitor counter and update date

The HTML pages use minimal Jekyll front matter and `site.time` to display the GitHub Pages build month automatically. This records the website build, not edits inside the external Notion embed. Use GitHub Pages for the rendered preview; a plain local HTTP server does not evaluate Liquid.

To activate GoatCounter, create and verify a free personal account at https://www.goatcounter.com/signup, enable “Allow adding visitor counts on your website” in settings, and set `GOATCOUNTER_SITE` in `assets/site-stats.js` to the verified HTTPS site origin (for example `https://your-code.goatcounter.com`). No API key belongs in this public repository. The count is the aggregate site visit total, may be cached for up to four hours, and is hidden when unavailable. See https://www.goatcounter.com/help/visitor-counter.
