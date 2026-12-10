# Lore & Matter — Public Article Archive

Welcome to the public Markdown repository for **[Lore & Matter](https://loreandmatter.com/en/)**, a multilingual knowledge archive exploring historical technologies, traditional skills, natural materials, and modern evidence-based practices.

This repository publishes the **article corpus only** (`articles/`) across six languages (`sr`, `en`, `de`, `es`, `fr`, `pt`) so readers, researchers, craftspeople, and translators can report issues, improve sources, refine translations, and propose new topics openly.

> **Scope notice:** The website engine, visual design, build pipeline, media optimization scripts, and private editorial tooling live in a separate private repository and are not mirrored here. Approved edits merged into `main` are synchronized automatically with the website build pipeline.

## Repository Structure

```text
articles/
  <locale>/        # sr | en | de | es | fr | pt
    <era>/         # lore (historical/traditional) | lab (modern/experimental)
      <topic>/     # building-energy, water-systems, agriculture, food, home, crafts, health, science keys
        <slug>.md  # article Markdown with YAML frontmatter
```

## Ways to Contribute

1. **Fix a typo, phrasing issue, or broken source link directly on GitHub**
   - Open any article file under [`articles/`](articles/), click the **Edit (pencil)** button, make your change, and open a Pull Request.
2. **Report a factual, translation, or safety issue**
   - Open an Issue using the [Error Report](../../issues/new?template=01-report-error.yml) form. *(Readers without a GitHub account can always use the **Report an error** button directly on any page of `loreandmatter.com`.)*
3. **Propose a new article or topic**
   - Use the [New Topic Proposal](../../issues/new?template=02-propose-article.yml) form or start a thread in [Discussions](../../discussions).
4. **Suggest sources or cross-language improvements**
   - Use the [Source or Translation Improvement](../../issues/new?template=03-source-or-translation.yml) form.

## Documentation

- [Contribution Guide](CONTRIBUTING.md)
- [Editorial, Source & Safety Standards](EDITORIAL_STANDARDS.md)
- [Content License (`CC BY-SA 4.0`)](LICENSE)
- [Organization Profile & Policies](https://github.com/Loreandmatter/.github)
