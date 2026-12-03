# Math & AI Lab

[Official Math & AI Lab website](https://mathailab.pk/) · Independent research and innovation initiative founded by Dr. Hira Benish. Explore [digital artifacts](https://mathailab.pk/artifacts.html) and [mathematics courses](https://mathailab.pk/courses.html).

Open index.html locally or serve the repository root with python -m http.server.
## Digital Artifacts

Edit `artifact-gallery.html` for directory links, introductions, and incident options. The build inserts `workbench.html` at the WORKBENCH comment. Edit `artifacts.css` for layout and `transit-investigation.js` for station readings and dispatch. The Learning page uses `cycle-practice.html`.

## Editing

Edit `footer.html` to change the shared quotation, collaboration invitation, or footer links. Edit `footer.css` for their layout and colors. Run `python build.py` and review the generated pages before publishing.

Edit build.py for content, templates and styles. Edit locator.js for the simulation. Run python build.py and review the rendered HTML and assets before committing. All public pages are static. No build dependencies, analytics, API tokens or private ThinkXP files are required.
## Publishing
Create the repository in the founder-controlled organization. Push this folder to main. For GitHub Pages on GitHub Free use a public repository. In Settings → Pages select Deploy from a branch, main, /(root). To host on Cloudflare Pages instead, connect only this repository, select main, no framework, no build command and the repository root as output. Use the supplied free subdomain. Verify all eight page routes and the locator after deployment.
## Contributions and recovery
Use individual GitHub accounts, issue or pull request review, and record each contributor and role. Grant access per repository. Keep organization ownership, two-factor recovery codes and hosting recovery in the founder’s control. Keep an independent clone and periodic release archives. Do not commit credentials or private student or project data.
## Model
The transit line is an idealized unweighted path. Sensors report exact shortest-path distances. A single remaining candidate enables dispatch; the highlighted route is the unique path from C. A fault at C requires no travel. All incidents are simulated.

### Release checks
Run `python build.py` and `python check_release.py`. Stage the reviewed output, rebuild, and run `git diff --exit-code` to check reproducibility. After deployment, run `python check_release.py --live`. At phone width, tap the menu, open a page, and follow the first homepage news card to ThinkXP.
