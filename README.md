# Vastu Global Consultant

Single-page static website for Dr. Radha Goel's scientific Vastu practice (Vastu Global Consultant) and Mukul Goel's astrology and numerology services. Plain HTML, CSS and a little JavaScript. No build step.

## Structure

```
index.html                  The whole page, including SEO tags and structured data
404.html                    Not-found page (GitHub Pages serves it automatically)
robots.txt, sitemap.xml     Search engine files
site.webmanifest            Icons and theme colour
.nojekyll                   Tells GitHub Pages to serve files as they are
scripts/set-domain.sh       One command to set your domain everywhere
assets/
  css/styles.css            All styling; colour tokens are at the top
  js/main.js                Copy buttons, gallery arrows, footer year
  img/                      Portrait, logo, favicon, social image
  img/photos/               Project and gallery photos (WebP)
```

## Before launch checklist

1. **Social links.** In the Contact section of `index.html`, replace the three placeholder links (search for `data-placeholder`):
   - YouTube: `https://www.youtube.com/@YOUR-CHANNEL`
   - Instagram: `https://www.instagram.com/YOUR-HANDLE`
   - WhatsApp: `https://wa.me/91XXXXXXXXXX` (country code plus number, digits only)
   Then remove the `data-placeholder` attribute from each. If an account does not exist yet, delete its `<li>`.
2. **Domain.** Run `./scripts/set-domain.sh yourdomain.com` (see below).
3. **Astro and numerology copy.** The service lists in the `astro-numerology` section are draft wording. Have Mukul Goel review them and add credentials, years of experience or session formats if wanted.
4. **Photos.** The Mohan Cooperative Health Solutions photo is small (about 320 px wide in the source file). Replace `assets/img/photos/mohan-office-noida.webp` with a larger original when available.

## Publish on GitHub Pages

1. Create a repository and upload everything in this folder to the `main` branch, with `index.html` at the top level.
2. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. The site appears at `https://<username>.github.io/<repo>/` after a minute or two.

## Use your own domain

1. Run `./scripts/set-domain.sh yourdomain.com`. It updates the canonical link, social tags, structured data, `robots.txt` and `sitemap.xml`, and writes the `CNAME` file.
2. At your domain registrar, add DNS records:
   - For the bare domain, four `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - For `www`, a `CNAME` record pointing to `<username>.github.io`.
3. In **Settings → Pages**, enter the domain and tick **Enforce HTTPS** once it becomes available.
4. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

Until the domain is set, the canonical and social-share URLs still point at the placeholder `goelvastuastro.com`.

## Common edits

- **Add a gallery photo:** save the image as WebP (about 1200 px wide, 4:3) in `assets/img/photos/`. In `index.html`, copy one `<figure class="slide">` block inside the `carousel` and change the image path, the tag (for example Industrial, Residential, Commercial, Healthcare) and the label.
- **Replace a photo:** overwrite the file in `assets/img/` with the same name.
- **Change colours:** edit the variables at the top of `assets/css/styles.css`. Dark mode values sit in the `prefers-color-scheme: dark` block.
- **Add social profiles to search results:** once the accounts exist, add a `"sameAs": [ ...profile URLs... ]` list to the `ProfessionalService` entry in the JSON-LD block in `index.html`.
