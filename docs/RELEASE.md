# Launch 0.10.0

## Prepare locally

Start from the unpacked OSS ZIP in an empty directory. It contains no .git history or GitHub credentials. Include the hidden .github directory. Pick a GitHub account or organization you control. Replace OWNER below with its name. If you rename CareerAtlas, change every instance. Run from the repository root with Python 3.11+, Node 22+, Git and an authenticated GitHub CLI.

    git init -b main
    python3 qa/configure.py OWNER/CareerAtlas
    python3 build.py
    python3 qa/coverage.py --check
    python3 qa/verify.py
    git add .
    git diff --cached --stat
    git commit -m "Prepare CareerAtlas 0.10.0"
    python3 qa/package.py

The configuration command embeds GitHub and issue links. Without it the site uses a credits link. Use the freshly generated release/Pages archive identified by its CareerAtlas-Pages prefix after configuration. Never upload the full repository as the site.

## Repository setup

    gh repo create OWNER/CareerAtlas --public --source=. --remote=origin --push

Confirm the repository contains only intended files, verify the checks, enable issues and protect main. Enable private vulnerability reporting as soon as available. Require MFA for maintainers. Check source terms, credits, data groupings and privacy before going public. Keep the unconfigured ZIP as a fallback only.

## Public launch

Review docs/PUBLISHING.md before the first push. Confirm the repository links work while signed out. Enable private vulnerability reporting in Settings → Code security. Connect Cloudflare Pages to the public repository as described in docs/PUBLISHING.md. Keep _headers in the site root and disable rewriting of HTML, CSS and scripts. On other hosts configure equivalent response headers. Check the real site with the following command using its HTTPS origin.

    python3 qa/verify.py https://your-public-host.example

Check both deep links in README on the public origin. On a phone and desktop reopen a downloaded report, check both share card sizes, verify the issue chooser and confirm the social preview. The share image is intended as a manual LinkedIn upload. Hash links do not provide role-specific preview images.

    git tag -a v0.10.0 -m "First open-source beta"
    git push origin v0.10.0
    gh release create v0.10.0 release/*.zip release/SHA256SUMS.txt --verify-tag --prerelease --title "CareerAtlas 0.10.0" --notes-file CHANGELOG.md

Use the actual site and repository URLs in the launch post. If a serious error slips through, restore the previous verified site or take the site offline, document the affected figures and cut a new patch tag. Do not silently replace a published tag.
