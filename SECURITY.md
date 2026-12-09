# Security Policy

## Scope
This private staging repository holds curated Catholic church directory
pages (`README.md`, `singapore/`, `philippines/`, `daily_updates/`,
including `VERIFICATIONS.md`) before promotion to the public
`catholic_churches` repository.

## Secrets & Sensitive Data
- Never commit API keys, OAuth tokens (`token*.json`),
  `credentials.json`, private keys, or `.env` files.
- Never commit raw scraped HTML caches (`data/cache/`), personal
  filesystem paths, or personal owner email addresses.

## Reporting a Vulnerability
1. Do not disclose publicly.
2. Contact `gabblinganalyst` privately at `gabblinganalyst@gmail.com`
   with affected files/commits, impact, and remediation notes.
3. Rotate/revoke any exposed credential immediately before rewriting git
   history.

## Supported Versions
Latest commit on `main`.
