# apilchaudhary.com.np

Personal website: plain [Hugo](https://gohugo.io/), no theme. Content is Markdown in `content/`, images are in `assets/images/`.

## Write in the browser

Open [/admin/](https://apilchaudhary.com.np/admin/) and choose **Sign In Using Access Token**. Saving commits to `main`, and the site updates a minute or two later.

Create the token once per device at [GitHub → Fine-grained tokens](https://github.com/settings/personal-access-tokens/new):

- Repository access: only `tyro-apil.github.io`
- Permissions: Contents, read and write
- Expiration: 90 days or less

The token stays in that browser, so sign out on shared computers.

To link to another page, select the words to link, press Ctrl+K, type part of the page's title, and press Enter twice.

## Write in an editor

Open the repository in its dev container, then:

```sh
hugo server -D
hugo new notes/kalman-filter.md
```

`http://localhost:1313/admin/index.html` also works in Chrome: **Work with Local Repository** edits the files on disk without signing in.

| Markdown | Result |
| --- | --- |
| `[Bayes](bayes-rule.md)` | Link to another page, which then lists this one under "Linked from" |
| `![Alt](/images/robot.jpg "Caption")` | Image, resized and converted to WebP. Consecutive photos sit side by side |
| `![Alt](/images/adder-diagram.png)` | A name ending in `-diagram` is inverted in dark mode |
| `![Title](https://www.youtube.com/watch?v=ID)` | Video |
| `> [!TIP]` | Callout; also `NOTE`, `IMPORTANT`, `WARNING` and `CAUTION` |
| `$E = mc^2$` | Maths. Write `\$` for a dollar sign |

The graph on `/notes/` is drawn from the links between pages. A page that links to more pages gets a bigger dot, and each cluster of linked pages shares a colour. `draft: true` keeps a page unpublished; new posts and projects start that way, and `-D` shows them locally.

## Deploy

Pull requests are built and checked for broken internal links. Pushes to `main` are too, then deployed to GitHub Pages.

The Hugo version is set once, in `.devcontainer/devcontainer.json`. The editor version is set in `static/admin/index.html`; when changing it, update its `integrity` hash and the version in the Content-Security-Policy as well.
