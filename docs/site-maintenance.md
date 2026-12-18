# Math & AI Lab — technical maintenance

Follow the [Website Maintenance and Publishing Policy](website-maintenance-and-publishing-policy.md) for all releases.

## Local quality checks

Run `python3 scripts/check_site.py` from the repository root before publishing. This uses only the Python standard library. It checks sitemap entries, their local HTML files and canonical URLs, duplicate sitemap URLs, and course mini-lab destination anchors. It does not run JavaScript or measure accessibility or loading performance.

## Deployment and search visibility

- Open the GitHub Pages settings and confirm the published branch, deployment status, custom domain and HTTPS.
- In the existing Google Search Console property for mathailab.pk, inspect the homepage, research, courses and people pages, then submit the existing https://mathailab.pk/sitemap.xml. Verify the actual indexed canonical and coverage status. Do not infer indexing from source metadata or a site: query.
- Run PageSpeed Insights for the homepage, research, course and lab pages. Record mobile and desktop reports with dates. Test keyboard-only navigation, zoom, reduced motion, and every interactive control on a real browser.

## Analytics (not installed)

Use a website analytics property controlled by the lab. Prefer a privacy-conscious configuration; document what is collected, retention and third-party sharing before enabling tracking. Measure aggregate page views, course engagement and lab visits; avoid collecting student names, email addresses, quiz answers, free-text reflections or private access codes. Do not add a dummy tracking ID or send data to an account whose ownership has not been confirmed.
