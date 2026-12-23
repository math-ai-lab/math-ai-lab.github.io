# Website Maintenance and Publishing Policy

This policy applies to everyone editing [Math & AI Lab](https://mathailab.pk/), including automated assistants. The published source is the root of the `main` branch of `math-ai-lab/math-ai-lab.github.io`. The site owner is Dr. Hira Benish.

## 1. Start from the current site

1. Read the requested change and identify the affected pages, shared code and content sources. Check `git status --short` for work already in progress.
2. Run `git fetch origin main` and record `git rev-parse origin/main`. Start from that revision in a clean branch or worktree. Preserve other contributors’ edits and uncommitted work.
3. Compare the affected public pages with the repository. If the live site is behind, check deployment status before treating the difference as a deletion.
4. Limit edits to the request. A general audit, redesign or SEO update leaves established navigation and published material in place. A specific owner request to change them is sufficient authorization. Record that decision with the change.

## 2. Preserve navigation and access

The approved main menu follows this order on desktop and mobile.

| Order | Label | Destination |
|---|---|---|
| 1 | Home | `/` |
| 2 | About | `/about.html` |
| 3 | Learning | `/courses.html` |
| 4 | Interactive Labs | `/artifacts.html` |
| 5 | Video Library | `/youtube.html` |
| 6 | Research | `/research.html` |
| 7 | Blogs | `/blogs.html` |
| 8 | Collaborations | `/collaborations.html` |
| 9 | Contact | `/contact.html` |

- Keep `menu.js`, static headers and the navigation template in `build.py` consistent. Verify the rendered menu after scripts finish and the fallback with JavaScript disabled. Preserve specialist lesson navigation.
- Keep Publications reachable at `/research.html#publications`. Preserve the three Research overview cards above Paper Reviews.
- Preserve the lab’s identity, typography, header, footer and existing tutor access. Check every affected page type when shared assets change.

## 3. Publish content without losing earlier work

- **Articles.** Keep the article page, `lab-publications.json`, `blogs-index.html` and `blogs.html` in sync. Check the full archive separately from the limited homepage feed. Verify that `lab-feed.js` preserves valid static cards if a feed is older or unavailable. Each article should appear once in the archive. Cross-list a paper review in Research without removing its Blogs link.
- **Courses and labs.** Preserve course cards, lesson URLs, workbooks, PDFs, notebooks and activity anchors. Keep one Mini Labs card per distinct tool with separate lesson links. Test that each link reaches the intended activity. For a new lab, follow Prime Lock’s guided approach with a clear first action, prediction, experiment, explanation, reflection and trial record.
- **Research.** Link to primary sources. Identify preprints, distinguish classroom demonstrations from reported experiments, and verify calculations and scope.
- **Moves and removals.** Check the previous sitemap, catalogues and inbound links. Retain working old URLs and anchors, or provide compatible redirects for approved moves. Update the sitemap and canonical metadata for affected pages.
- **Privacy.** Keep credentials, private pilot materials, student records and personal submissions out of the public repository.

### Editorial and AI-use checks

- Follow the [public editorial and AI-use standards](https://mathailab.pk/editorial-policy.html). Credit confirmed contributors, describe substantial AI assistance where relevant, distinguish demonstrations and hypotheses from established results, and provide reproducible materials or source links where practical.
- Keep both lab-library navigation rows below their hero banners. Preserve every existing card and deep link. Update both the published pages and the corresponding content fragments when editing the lab catalogues.

## 4. Verify before publishing

Run these commands from the repository root. For documentation-only updates, check Markdown links and confirm the diff contains only intended documentation changes.

```sh
python3 scripts/check_site.py
python3 check_release.py
git diff --cached --check
git diff --cached --name-status
git diff --cached
```

Stage only the intended files before inspecting the staged diff. Review every deletion, rename and large generated change against the original request. If a generator is needed, run it in an isolated worktree first and inspect its output. Never publish unrelated generated changes.

The scripts check selected navigation, archive, sitemap, canonical and course lab requirements. They run when invoked. They do not enforce branch protection or test browser interactions.

For changes to the public site, also perform the following checks.

- Compare the old and new URLs, article and course lists, downloads and changed internal links. Check for missing content even when the HTTP response succeeds.
- Test affected pages at narrow phone and desktop widths, including keyboard navigation, visible focus, menu opening and closing, and horizontal overflow. Test reduced motion for animations.
- Open Blogs from Home, wait for the feed, and follow affected cards. Test changed activities, feedback, reset and downloads. Check the browser console for new errors.
- Resolve regressions caused by the change. Document any pre-existing failure or check that could not be performed.

## 5. Publish and verify the live result

1. Fetch `origin/main` again immediately before publishing. If the revision changed, integrate the latest work and repeat affected checks. Use a normal fast-forward update or a reviewed pull request. Never force-push over someone else’s work.
2. Record the commit, changed paths and tests. Check the GitHub Pages deployment for that commit. For public site changes, run `python3 check_release.py --live` and inspect the changed URLs on mathailab.pk after deployment.
3. Report the live result with links, outstanding issues and any unverified checks. A successful push alone does not establish that visitors can see the update.

## 6. Recover a regression

Pause further publication of the affected change. Compare the current files with the last verified revision. Restore only the affected content or revert an isolated faulty commit in a new commit. Preserve later contributions. Repeat the local and live checks and add a regression check for the failure where practical.

See [Technical maintenance](site-maintenance.md) for deployment, accessibility and search visibility checks.
