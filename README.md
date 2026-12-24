# apilchaudhary.com.np

Personal website, built with [Hugo](https://gohugo.io/) and no theme.

## Run locally

Open the repository in its dev container, then:

```sh
hugo server
```

## Write

```sh
hugo new notes/kalman-filter.md
hugo new posts/my-post.md
hugo new projects/my-project.md
```

Notes publish as soon as they are pushed to `main`. Posts and projects start with `draft = true`; remove it to publish.

### Link pages

| Markdown | Result |
| --- | --- |
| `[](bayes-rule.md)` | Link that uses the note's title |
| `[Bayes](bayes-rule.md#proof)` | Custom text, linking to a heading |
| `[](../posts/twos_complement.md)` | Link to a page in another section |

- Every linked page lists its backlinks under "Linked from".
- The graph on `/notes/` is drawn from the same links and coloured by each note's first tag.
- A link to a note that doesn't exist yet shows as plain text and prints a build warning.

### Images

Put images in `assets/images/` and use `![Alt text](/images/photo.jpg)`. They are resized and converted to WebP during the build. For captions, use the `static_image`, `dark_mode_diagram` (inverted in dark mode) or `image_pair` shortcodes.

## Deploy

Every pull request is built and checked for broken internal links. Pushing to `main` does the same, then deploys to GitHub Pages.

The Hugo version is pinned in `.github/workflows/hugo.yaml` and `.devcontainer/Dockerfile`; update both together.
