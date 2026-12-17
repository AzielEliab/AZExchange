# AZExchange download tracker

Worker name: `azexchange-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests do not deploy it, and a pull request does not deploy it. Do not describe this tracker as LIVE. A deploy happens only after an explicit operator OK, and only after a new `AZEXCHANGE_DOWNLOADS` KV namespace exists (Cap-7 ≠ ICANN, paid sat HELD, Remain-OFF).

Expected route after that deploy: `https://azexchange-download-tracker.vibelock.workers.dev/`

`GET /download` and `GET /go` return `public/azexchange-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). The archive is the repository tree at package.json version **0.1.0**. The response is the gzip itself, not a redirect to GitHub. GitHub Releases has no asset. Do not invent another version.

The archive is the advisory preview starter. This Worker does not run `preview-match`, allocate a resource, or mint a receipt.

## Count

KV binding `DOWNLOADS`. Create a new namespace titled `AZEXCHANGE_DOWNLOADS` and replace the placeholder id in `wrangler.toml` before deploy. The checked-in id is the all-zero placeholder `00000000000000000000000000000000`. Do not reuse another product's namespace id.

Key layout: `azexchange|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` and `GET /go` count a download. `HEAD /download` does not. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`. Forks are always allowed. A different owner/repo is stored as a fork.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. The optional `AZIEL_RUNTIME` service binding names the existing runtime Worker. It does not create that Worker. When the binding is absent, the proxy uses `AZIEL_RUNTIME_ORIGIN`.

`/stats` JSON matches the memory tracker: `project`, `total`, `views`, `downloads`, `by_repo`, `by_branch`, `by_fork`, `breakdown`, `summed`, `github` (`stars`, `forks`, `watchers`, `release_download_count`, `fetched_at`), human/bot fields, `classification`, and `note`.

## Worker UI

The homepage stamps the everblooming sigil (`public/sigil.png`, rose-star brand mark) as a visual mark only. It is not a control. Hashtag parts are specific to AZExchange (`#azexchange`, `#azexchange-preview`, `#azexchange-offer`, `#azexchange-kinds`, `#azexchange-forks`, `#azexchange-honesty`). The About Aziel section is the published-work block. The FoldLock corpus tip stays on the page: the tip is REAL, the library host is LIVE, in-process D1 is SLOT, and this tracker is not deployed. Public identity is Aziel Eliab only.

## Local

```bash
cd workers/download-tracker
npm install
npx wrangler dev
```

`wrangler dev` simulates `DOWNLOADS` locally. It does not create the KV namespace and it does not deploy.

Open the printed local URL. `GET /download` serves the archive from `public/`.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

The script pins mtime, owner, and gzip header so two packs of the same tree match.

Author: Aziel Eliab. Apache-2.0. Forks always allowed.
