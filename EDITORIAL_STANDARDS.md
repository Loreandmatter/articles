# Editorial, Source, and Safety Standards

Articles in `Loreandmatter/articles` balance practical clarity with conservative historical scholarship and safety awareness.

## 1. Two Complementary Perspectives

- **Lore (`lore/`):** Historical methods, crafts, tools, and traditional practices explained through surviving evidence and clear mechanism, without romanticizing origin myths.
- **Matter (`matter/`):** Modern materials science, engineering, testing methods, and contemporary adaptations, clearly separated from unverified amateur claims.

## 2. Frontmatter Schema Expectations

Every article uses YAML frontmatter validated by CI:

- `title`, `description`, `excerpt`: accurate to actual scope without clickbait or overstated promises.
- `slug`, `conceptId`, `language`, `era`, `topic`: canonical metadata keys used by the publishing pipeline. Public folder names (`lore`/`matter` and localized topic names) match the live URLs on `loreandmatter.com`, while YAML `era` (`lore` or `lab`) and `topic` retain their canonical internal keys.
- `year`, `yearDisplay`, `originCountries`, `originBasis`, `originDisplay`: keep documented context strictly separate from claims of ultimate invention.
- `tags`: 5 to 7 curated topic tags matching the article language.
- `sources`: authoritative references (`title` + `url`) supporting material claims in the body.
- `dateCreated`, `dateUpdated`: ISO timestamps; do not bump `dateUpdated` for whitespace or minor wording cleanups.

## 3. YMYL & Harm Prevention

Topics touching **health, foraging/botanicals, food preservation, drinking water, chemicals, combustion/fire, electricity, or structural building** require clear scope limits:

- Keep or include `<aside class="article-warning" role="note">` with specific risks and contraindications.
- Distinguish small bench demonstrations from code-compliant residential engineering, medical treatment, or food-safety certification.
- Never replace institutional thresholds (e.g., CDC, USDA, EFSA, OSHA, ICC, CCI) with informal estimates.

For organization-wide policies, see [`Loreandmatter/.github`](https://github.com/Loreandmatter/.github/blob/main/docs/EDITORIAL_PRINCIPLES.md).
