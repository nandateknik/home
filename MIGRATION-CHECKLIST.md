# Migration checklist — Blogger to GitHub Pages

## Phase 1 — Static corporate build (this package)
- [x] Preserve brand name, contact channel and general service positioning.
- [x] Create static-first responsive homepage.
- [x] Create six separate service landing pages.
- [x] Create company profile, portfolio, article index, contact and privacy pages.
- [x] Preserve three recent article URLs using static HTML pages.
- [x] Add legacy page-path redirects for key Blogger pages.
- [x] Add CNAME, robots.txt, sitemap.xml, favicon, 404 and README.
- [ ] Complete HTML/link/metadata/schema validation in a browser.
- [ ] Review design and copy with site owner.

## Phase 2 — Full content export and reconciliation
- [ ] Export Blogger content XML (Settings → Manage blog → Back up content).
- [ ] Inventory every post/page URL, title, date, labels, images and canonical.
- [ ] Identify high-value indexed URLs and preserve their exact paths where possible.
- [ ] Migrate remaining articles and static pages.
- [ ] Import approved original images and project documentation.
- [ ] Review product/shop references; shop is separate at toko.nandateknik.com.

## Phase 3 — QA and SEO
- [ ] Test all pages on desktop, tablet and mobile.
- [ ] Check HTTP status, canonical, title, meta description, H1, internal links and alt text.
- [ ] Validate JSON-LD with Rich Results Test / Schema Markup Validator.
- [ ] Run Lighthouse / PageSpeed on homepage and representative service pages.
- [ ] Check sitemap and robots.txt.
- [ ] Compare old URL inventory against new URL map.
- [ ] Test WhatsApp links and form message encoding.

## Phase 4 — Controlled production cutover
- [ ] Create repository and enable GitHub Pages preview.
- [ ] Confirm preview and obtain owner approval.
- [ ] Verify custom domain in GitHub.
- [ ] Change only the `www` DNS CNAME after approval; leave `toko` records untouched.
- [ ] Enable HTTPS.
- [ ] Confirm root/apex redirect policy with DNS provider.
- [ ] Submit sitemap in Search Console and monitor indexing.
- [ ] Keep Blogger backup and rollback instructions available.
