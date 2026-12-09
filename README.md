# Sam Akeyo — personal website, v0.1

A responsive, static modern editorial website. No dependencies, analytics, external fonts, or stock photos. The monogram and illustrations are original simple SVG placeholders. All pages use relative links, so the website works in a GitHub Pages project repository or at a domain root.

## Preview
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000`.

## Deploy
Create a private GitHub repository `samakeyo-website` and upload the contents of this directory (not the directory itself). Connect the repository to Cloudflare Pages with no framework, no build command, and output directory `.`. Alternatively, if repository visibility and account support permit, enable GitHub Pages from the main branch root.

## Before publishing
- Confirm biography, contractor attribution, and all professional descriptions.
- Replace the monogram with your own portrait if desired.
- Add verified public contact and professional profile links.
- Add real reading entries and original photographs; obtain consent for recognizable dancers in media.
- Review any employer-related content for confidentiality before publishing.
- Keep draft material and unpublished data outside the deployed directory.

## Next development step
This static prototype deliberately has no build dependency. Port the page shell, CSS, and content to Astro content collections once the visual direction and initial content are approved.