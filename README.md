# AI-Powered Customer Support Platform

An AI-powered platform for analyzing and managing customer support tickets.

## Project Structure

- `backend/` — Backend APIs and business logic.
- `ml/` — Machine learning models and classification pipelines.
- `data/` — Project datasets.
- `docs/` — Project documentation.
- `frontend/` — User interface.
- `rag/` — Gemini embeddings, Pinecone indexing, retrieval, and evaluation.

## Knowledge base and retrieval

The starter knowledge base is under `data/kb/`. It contains reviewed Markdown
articles with title, category, keywords, troubleshooting steps, and escalation
guidance. The Pinecone client creates the configured 768-dimensional cosine
index automatically when it is missing.

Set these environment variables locally:

```text
GEMINI_API_KEY=...
PINECONE_API_KEY=...
PINECONE_INDEX_NAME=customer-support-kb-rag-vectors
PINECONE_NAMESPACE=customer-support-kb
PINECONE_CLOUD=aws
PINECONE_REGION=us-east-1
```

From the repository root:

```text
python -m rag.index_kb
python -m rag.eval_retrieval
```

For a replacement corpus, regenerate from the PDF and rebuild Pinecone:

```text
python -m rag.import_pdf --replace
python -m rag.index_kb --rebuild
```

The importer preserves existing Markdown by default; `--replace` is required
for an intentional replacement. Failed indexing batches are logged to
`data/index_failures.jsonl` and can be safely retried because vector IDs are
deterministic article slugs.

If Gemini quota interrupts indexing, resume with the last successful article
offset, for example `python -m rag.index_kb --start 248`.

The retrieval evaluation reads `data/kb_test_set.csv` when Person E provides
the shared test set and writes `data/retrieval_metrics.json`.

## Milestone 3 setup and verification

Copy `.env.example` to `.env`, replace the example secrets, then start PostgreSQL
with `docker compose up -d`. Install backend dependencies with
`python -m pip install -r backend/requirements.txt -r rag/requirements.txt`,
then run `python -m pytest -q` from the repository root. Start the API from
`backend/` with `uvicorn app.main:app --reload`. Install frontend dependencies
and build from `frontend/` with `npm ci` and `npm run build`.

The integration defaults are Jira mock, email dry-run, and IMAP mock/disabled.
Choose live modes explicitly and configure credentials only in `.env`. The
current automated suite has 87 passing tests and the frontend production build
passes. The role E report documents remaining limits: no browser end-to-end
run, insufficient customer ratings, and no independently verified severity
labels. The documented severity result is 35% on a provisional 20-ticket set,
below the 85% target. Do not treat Milestone 3 as production deployment-ready
until those evaluations, live integration checks, and deployment configuration
are completed.

## Team Workflow

We use GitHub branches and pull requests to collaborate.
