# Nanda Teknik — GitHub Pages Website

Static-first corporate website migration package for **www.nandateknik.com**.

## Current scope
- Corporate homepage and company profile.
- Six service divisions: AC & HVAC, CCTV, Server & Network, Kitchen Engineering, Electrical, Software House.
- Services overview and one SEO landing page per division.
- Portfolio overview using only project titles already visible on the previous website; original job photos are intentionally not fabricated.
- Articles: three recent articles recreated at their existing Blogger URL paths.
- Contact form that prepares a WhatsApp message locally; it does not store or submit form data to a server.
- Privacy page, sitemap, robots.txt, CNAME, 404 page, and legacy page redirects.
- Toko online dipisahkan dan disiapkan untuk subdomain `toko.nandateknik.com`; subdomain belum dianggap live pada Phase 1.

## Important migration status
This package is a **Phase 1 migration build / preview**, not permission to switch production DNS. The Blogger theme XML was available, but a complete Blogger content export (posts, pages, comments, product catalogue and original media) was not present in the source materials. Three current articles and the visible service/company information have been recreated; the full historic archive and original media still need reconciliation.

The AC price table from the old landing page was not copied because the source page itself labels those amounts as examples requiring confirmation. No prices are published in this build.

## Preview locally
Open `index.html` in a browser. For best testing, run a local static server from this directory (for example `python -m http.server 8000`) and visit `http://localhost:8000`.

## Publish to GitHub Pages (after review)
1. Create or select a GitHub repository for the Nanda Teknik company website.
2. Upload the **contents** of this folder to the repository root (not the parent folder).
3. In repository Settings → Pages, choose deployment from the `main` branch and `/ (root)`.
4. Keep the root `CNAME` file containing `www.nandateknik.com`.
5. First test the generated `https://<account>.github.io/` URL. Do not change production DNS yet.
6. In GitHub Pages settings, add `www.nandateknik.com` as the custom domain and verify domain ownership as GitHub recommends.
7. Only after the preview passes QA, update DNS at the domain provider: create a `CNAME` record for host `www` pointing directly to the account's GitHub Pages hostname (`<account>.github.io`, without a repository path). Do not change unrelated records or the `toko` subdomain.
8. Enable Enforce HTTPS after GitHub finishes certificate provisioning.

GitHub Pages custom-domain and HTTPS guidance:
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

## SEO and URL notes
- Canonical URLs use `https://www.nandateknik.com`.
- Existing article paths migrated in this package are kept exactly as they were.
- Existing Blogger page paths under `/p/` have HTML meta-refresh + JavaScript redirects to the new clean URLs. GitHub Pages static hosting does not provide configurable per-path HTTP 301 rules; if true 301 redirects are required, use a redirect-capable edge/CDN or keep the legacy path content in place.
- `sitemap.xml` lists only the new canonical pages and the three migrated articles.
- After the final domain cutover, submit `https://www.nandateknik.com/sitemap.xml` in Search Console and monitor Page indexing and Crawl Stats.

## Required before production
- Export the complete Blogger content XML and reconcile all historical posts and pages.
- Confirm business descriptions, warranty language, service scope and operating hours.
- Add approved original project photos and image alt text.
- Verify portfolio project titles, client naming/publication permission and project descriptions.
- Confirm whether TV Digital / Parabola and Water Heater remain active services (currently kept as supplementary/related offerings, not one of the six main divisions).
- Test all mobile breakpoints, WhatsApp form, internal links, canonical tags, sitemap and structured data.
- Compare the old and new URL inventory to ensure no valuable indexed URL is lost.

## Brand and contact currently carried over
- Brand: Nanda Teknik Banyuwangi / Mandiri Usaha Teknik
- Location: Sukowidi, Banyuwangi, Jawa Timur
- WhatsApp: +62 823-3120-1148
- Planned shop subdomain: `toko.nandateknik.com` (launch later, separate system)
- Instagram: https://www.instagram.com/nandateknik_banyuwangi
- Facebook: https://www.facebook.com/nandateknikbanyuwangi
