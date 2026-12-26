# apilchaudhary.com.np

Personal website: plain [Hugo](https://gohugo.io/), no theme. Content is Markdown in `content/`, images are in `assets/images/`.

## Write

Open the repository in its dev container, then:

```sh
hugo server -D
hugo new notes/kalman-filter.md
```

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

The Hugo version is set once, in `.devcontainer/devcontainer.json`.
