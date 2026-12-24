# htmx + Intlayer template

An htmx page rendered by Express in English, French, Spanish and Arabic, with a language switcher and server fragments that answer in the language of the visitor.

[Live demo](https://htmx.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/htmx) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

You need [Bun](https://bun.sh).

```sh
git clone https://github.com/aymericzip/intlayer-htmx-template.git my-app
cd my-app
bun install
bun run dev
```

Open <http://localhost:3000>.

## Make it yours

| To                       | Do this                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Change a text            | Edit [`src/app.content.ts`](./src/app.content.ts), or any other `*.content` file      |
| Add or remove a language | Edit `locales` in [`intlayer.config.ts`](./intlayer.config.ts)                        |
| Translate missing texts  | `bunx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill)) |

## Why Intlayer

- Each component keeps its texts in a file beside it, and TypeScript flags a missing or misspelled key.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/htmx)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs
