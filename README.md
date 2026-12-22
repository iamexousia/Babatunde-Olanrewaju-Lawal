# Babatunde Olanrewaju Lawal — Portfolio

Static portfolio built with HTML, CSS, and vanilla JavaScript. Includes case studies, a 3D skill ring, website carousel, illustration lightbox, and testimonials. Dark mode is the default; a visitor's theme choice is saved locally.

## Preview locally

Install Node.js 18 or newer, then run:

```sh
npm start
```

Open http://localhost:3051. No dependencies or build step are required. Set PORT to use a different port.

## Publish with Vercel

Upload all this folder's contents to your GitHub repository, keeping index.html,
vercel.json, the CSS/JS files, and assets/ together at the repository root.
Import that repository into Vercel. Set Root Directory to the folder containing
index.html (leave it at the repository root if you uploaded the contents there).
The included vercel.json selects the Other framework preset, skips the build,
and serves the project root. No Node server is needed on Vercel.
Commit changes to main to trigger a new deployment.

## Publish with GitHub Pages

1. Create a GitHub repository and upload this folder's contents, including the assets folder. Keep index.html at the repository root.
2. Open Settings → Pages. Choose Deploy from a branch, then main and / (root).
3. Save and open the published URL once deployment completes.

For the large collection of image files, use Git or GitHub Desktop to upload the folder. Do not upload the ZIP itself as the website.

## Files

- index.html: homepage and section content
- plan-it.html, chopvite-admin.html, noirak.html, sendover.html: case studies
- assets/: images and local fonts referenced by the site
- CSS and JavaScript files: section styles and interactions
- server.cjs: local preview server only; GitHub Pages serves the static files directly

The site uses relative paths so it can be hosted under a GitHub Pages repository URL. Reduced-motion preferences are respected. The image viewer supports Escape and arrow-key navigation.

## Updating content

Edit text and links in the HTML files. Replace images in assets/ and update their references as needed. When changing CSS or JavaScript, increment the corresponding ?v= query in the HTML to refresh cached assets.

## Ownership

Portfolio content, artwork, and project imagery belong to their respective owners. No open-source license is granted by this package.
