# Contributing to the Lore & Matter Article Archive

Thank you for helping improve Lore & Matter. You do not need to be a programmer or install `git` locally to contribute — you can suggest edits directly in GitHub's web editor or file a structured Issue.

## Quick Start (Web Editor)

1. Navigate to the article file in `articles/<locale>/<era>/<topic>/<slug>.md`.
2. Click **Edit this file** (the pencil icon in GitHub).
3. Make clear, focused changes while preserving valid YAML frontmatter.
4. Click **Propose changes**, describe what evidence supports the change, and open a Pull Request.

If you prefer not to create a pull request, open one of our Issue forms or start a thread in [Discussions](../../discussions).

## Core Requirements for Pull Requests

1. **Verifiable evidence:** Trace factual claims to primary historical records, technical standards, peer-reviewed studies, or recognized institutional references. AI-generated summaries are not acceptable sources.
2. **Accurate origins & dates:** Treat the earliest surviving artifact or text as a documented context, never as automatic proof of where or when a craft was invented.
3. **Safety & YMYL caution:** Preserve or strengthen practical warnings (`<aside class="article-warning" role="note">`) for food preservation, botanical/health topics, water treatment, fire, electricity, chemicals, and tools. Do not add unverified medical claims, uncalibrated DIY safety promises, or invented recipes/dosages.
4. **Natural language & six-locale consistency:** Write idiomatic prose in the target language (`sr`, `en`, `de`, `es`, `fr`, `pt`). When a substantive factual change affects all six versions of a `conceptId`, list the related locales in your PR description (or update them together).
5. **Protected metadata fields:** Do **not** alter `slug`, `conceptId`, `dateCreated`, `coverImage`, `era`, or `topic` unless explicitly fixing a confirmed bug with maintainer approval. Only change `dateUpdated` when making substantial factual revisions, not cosmetic formatting edits.
6. **File hygiene:** Keep Unix line endings (`LF`), valid YAML frontmatter, 5–7 relevant tags, and do not add files outside `articles/` unless discussed beforehand.

## Contributor Licensing & Rights

By submitting a pull request or contribution to this repository, you agree that your textual contribution is original or properly permitted by you and is licensed under the repository's **CC BY-SA 4.0** terms (`LICENSE`), granting Lore & Matter and downstream readers the rights defined under CC BY-SA 4.0, including publication on `loreandmatter.com` with attribution.

Please follow the [Code of Conduct](https://github.com/Loreandmatter/.github/blob/main/CODE_OF_CONDUCT.md) and review [EDITORIAL_STANDARDS.md](EDITORIAL_STANDARDS.md).
