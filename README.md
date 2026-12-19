# BOLD777 website package

Reference-inspired original multi-page static website. All graphic artwork files in assets/ are unbranded.

## Deploy to GitHub + Vercel
1. Extract the ZIP. Upload the contents of this folder to the root of a GitHub repository.
2. Import the repository into Vercel as an **Other / static** project. No build command is needed. Output directory is the repository root.
3. `vercel.json` enables clean URLs (`/about-us` instead of `/about-us.html`).
4. Add `bold777.com` as the production domain in Vercel only if you control it and have configured DNS.
5. The canonical tags, sitemap and robots.txt currently point to `https://bold777.com/`. If deploying to a different production domain, replace this base URL consistently in all HTML files, robots.txt and sitemap.xml. Avoid indexing the Vercel preview URL as duplicate content.

## Important review before publishing
- Live platform features, bonus amounts, deposits, withdrawal methods, age/jurisdiction rules and contact details could not be verified from `https://bold777.com/` during generation. Content deliberately avoids unsupported numerical claims.
- This is a **information website** with no working signup, login or payment form. Buttons linking to `https://bold777.com/` point to the intended official destination.
- The Privacy Information and Terms pages describe this static informational site, **not** the gaming operator's legal policy. Review and tailor them to the actual business and hosting setup before public launch.
- `assets/scene-*.webp` and topic art are original, brand-free illustrations. BOLD777 text branding appears only in HTML, not inside image artwork.
- The site loads Google Fonts. Self-host fonts if third-party requests are a concern.
