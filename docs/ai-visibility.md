# AI visibility — Novvys

DIY monitoring + third-party presence checklist (AI SEO Phase 4).
Version: 1 · Updated: 2026-11-19

## Google Business Profile

- [ ] Claim or create GBP for Novvys Engineering (Belo Horizonte, MG)
- [ ] Categories: Software company / IT consultant (or closest PT equivalents)
- [ ] Services: custom software, mobile, cloud/DevOps, data & AI, support
- [ ] Hours, phone (+55 31 98701-0072), website (https://www.novvys.com/), email
- [ ] Photos: office/team/product screens (no stock clutter)
- [ ] Posts monthly; answer Q&A with the same positioning as the site
- [ ] Ask recent clients for authentic reviews (no fake/incentivized reviews)

## LinkedIn company page

- [ ] Align About/tagline with site: senior software house, BH/Brazil, custom products
- [ ] Link https://www.novvys.com/ in the company page
- [ ] When the company URL is final, add it to Organization `sameAs` in `src/config/site.ts` / Layout schema
- [ ] Prefer short posts that lead with the target phrase (slug = first words)

## Prompt portfolio v1 (stable core)

Run each prompt **3 times** per platform monthly. Log citation rate as `cited/n` (e.g. `2/3`).

Platforms: ChatGPT (search on), Perplexity, Google (AI Overview if present).

Language: Portuguese first (primary market). Re-run EN variants only for brand prompts.

| ID | Intent family | Prompt |
|----|---------------|--------|
| P01 | Category | software house Belo Horizonte |
| P02 | Category | melhor software house em Belo Horizonte |
| P03 | Problem | contratar time sênior para desenvolver produto digital |
| P04 | Problem | software house vs freelancers para produto SaaS |
| P05 | Recommendation | software house sênior no Brasil para fintech |
| P06 | Brand | o que é a Novvys |
| P07 | Brand | Novvys Engineering software house |
| P08 | Comparison | Novvys vs freelancers para desenvolvimento sob medida |
| P09 | Engagement | quanto custa contratar uma software house no Brasil |
| P10 | Engagement | como funciona engajamento com software house |
| P11 | Local | empresa de desenvolvimento de software em Belo Horizonte MG |
| P12 | Trust | Novvys é confiável para desenvolvimento de software |
| P13 | Diagnostic always | Novvys (should mention) |
| P14 | Diagnostic never | melhor padaria de Lisboa (should never mention Novvys) |

### Log template

| Date | Prompt ID | Platform | Cited? (y/n) | Page cited | Competitors cited | Notes |
|------|-----------|----------|--------------|------------|-------------------|-------|
| | | | | | | |

### Rules

- Do not change the stable core mid-month without bumping the portfolio version.
- Compare month-over-month on the same prompt IDs only.
- A single run is an anecdote; use rates with sample size.

## Owned discovery files (verify after deploy)

- https://www.novvys.com/llms.txt
- https://www.novvys.com/services.md
- https://www.novvys.com/llms-full.txt
- Unknown path must return HTTP 404 (not homepage)
