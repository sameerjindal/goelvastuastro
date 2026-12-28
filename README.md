# Vastu Global Consultant

Single-page static website for Dr. Radha Goel's scientific Vastu practice (Vastu Global Consultant) and Mukul Goel's astrology and numerology services. Plain HTML, CSS and a little JavaScript. No build step.

## Structure

```
index.html                  The whole page, including SEO tags and structured data
404.html                    Not-found page (GitHub Pages serves it automatically)
robots.txt, sitemap.xml     Search engine files
favicon.ico                 Browser tab icon (built from the Vastu Global logo)
site.webmanifest            App icons and theme colour
.nojekyll                   Tells GitHub Pages to serve files as they are
scripts/set-domain.sh       One command to set your domain everywhere
assets/
  css/styles.css            All styling; colour tokens are at the top
  js/main.js                Copy buttons, photo viewer, footer year
  img/                      Portrait, logo, icons, social image
  img/photos/               Gallery photos, 1200 px WebP (shown in the viewer)
  img/photos/thumbs/        640x480 WebP versions used in the gallery grid
```

## Before launch checklist

1. **WhatsApp link.** It opens a chat with +91 78200 31021 (`https://wa.me/917820031021`). Change the digits in `index.html` if you want a different number.
   **Instagram link.** It points to `https://instagram.goelvastuastro.com`. Once your domain is live, set that subdomain to forward to your Instagram profile at your domain provider, or the link will not open.
2. **Domain.** Run `./scripts/set-domain.sh yourdomain.com` (see below).
3. **Astro and numerology copy.** The service lists in the `astro-numerology` section are draft wording. Have Mukul Goel review them and add credentials, years of experience or session formats if wanted.

## Publish on GitHub Pages

1. Create a repository and upload everything in this folder to the `main` branch, with `index.html` at the top level.
2. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.

## Domain (goelvastuastro.com, bought at GoDaddy)

The site is already set up for `goelvastuastro.com`: the canonical link, social tags, structured data, `robots.txt`, `sitemap.xml` and the `CNAME` file all use it. No script needs to run. (`scripts/set-domain.sh` is only for switching to a different domain later.)

1. Upload everything in this folder to the repository's `main` branch, replacing the old files. Keep the `CNAME` file.
2. In **Settings → Pages**, check that the custom domain is `goelvastuastro.com` and tick **Enforce HTTPS**.
3. In GoDaddy **DNS**, check these records (remove any others for `@` and `www`, such as GoDaddy parking or forwarding):
   - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - A `CNAME` record for `www` pointing to `<username>.github.io`.
4. Instagram link: `instagram.goelvastuastro.com` must be set up as **forwarding** in GoDaddy (Domains → DNS → Forwarding → Add subdomain `instagram`, forward to the Instagram profile URL). Do not point it at GitHub.
5. In Google Search Console, add `https://goelvastuastro.com/`, submit `https://goelvastuastro.com/sitemap.xml` and ask for indexing of the home page.

## Common edits

- **Add a gallery photo:** save a 1200 px WebP in `assets/img/photos/` and a 640x480 (4:3) WebP of the same name in `assets/img/photos/thumbs/`. In `index.html`, copy one `<figure>` block inside the gallery grid and change the file names, `data-caption`, `data-cat` (land, industrial, homes or events), `data-cat-label`, the `alt` text and the caption. Update the count shown on the matching tab and on "All". For search engines, also add the photo to the `ImageGallery` data in the head and to the image list in `sitemap.xml`. The grid shows 8 photos at a time, set by `PAGE` in `assets/js/main.js`.
- **Add a gallery category:** add a button in the `filters` row (copy one, new `data-cat` value) and use that value on the new photos' `<figure>`.
- **Replace a photo:** overwrite the file in `assets/img/` with the same name.
- **Change colours:** edit the variables at the top of `assets/css/styles.css`. Dark mode values sit in the `prefers-color-scheme: dark` block.
- **Add social profiles to search results:** once the accounts exist, add a `"sameAs": [ ...profile URLs... ]` list to the `ProfessionalService` entry in the JSON-LD block in `index.html`.
