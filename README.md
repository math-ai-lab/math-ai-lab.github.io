# Math & AI Lab

**Before editing or publishing**, read the [Website Maintenance and Publishing Policy](docs/website-maintenance-and-publishing-policy.md).

[Official Math & AI Lab website](https://mathailab.pk/) · Independent research and innovation initiative founded by Dr. Hira Benish. Explore [digital artifacts](https://mathailab.pk/artifacts.html) and [mathematics courses](https://mathailab.pk/courses.html).

Open index.html locally or serve the repository root with python -m http.server.
## Digital Artifacts

Edit `artifact-gallery.html` for directory links, introductions, and incident options. The build inserts `workbench.html` at the WORKBENCH comment. Edit `artifacts.css` for layout and `transit-investigation.js` for station readings and dispatch. The Learning page uses `cycle-practice.html`.

## Editing

Edit `footer.html` to change the shared quotation, collaboration invitation, or footer links. Edit `footer.css` for their layout and colors. For generated pages, follow the isolated build procedure below.

Edit build.py for content, templates and styles. Edit locator.js for the simulation. Review the affected HTML and assets before committing. All public pages are static. No build dependencies, analytics, API tokens or private ThinkXP files are required.
## Publishing
GitHub Pages publishes the repository root from `main`. Use the [publishing checklist](docs/website-maintenance-and-publishing-policy.md#4-verify-before-publishing) and verify the live deployment. Run generators in an isolated worktree when needed and inspect the output before staging.

## Contributions and recovery
Use individual GitHub accounts, issue or pull request review, and record each contributor and role. Grant access per repository. Keep organization ownership, two-factor recovery codes and hosting recovery in the founder’s control. Keep an independent clone and periodic release archives. Do not commit credentials or private student or project data.
## Model
The transit line is an idealized unweighted path. Sensors report exact shortest-path distances. A single remaining candidate enables dispatch; the highlighted route is the unique path from C. A fault at C requires no travel. All incidents are simulated.

### Release checks
Run `python3 scripts/check_site.py` and `python3 check_release.py` locally. After a website deployment, run `python3 check_release.py --live`. See [technical maintenance](docs/site-maintenance.md) for browser and search checks.
