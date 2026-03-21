# ARIA V3 Implementation Backlog

## Purpose
This document turns the V3 product proposal into an executable plan for the current ARIA codebase.

It assumes:
- no full rewrite in the short term
- incremental evolution from the current Express/PostgreSQL-ready application
- priority on business value, data model quality, and future provider integrations

## Product Direction
ARIA evolves from a secure label cockpit into a multi-artist operating system for:
- rights and declarations
- catalog and metadata
- analytics and revenue estimation
- contracts and signatures
- marketing and smart links
- grants and career management

## Guiding Rules
- Keep the current backend and extend it by modules.
- Separate business entities from provider sync logic.
- Never expose external AI providers directly to the browser.
- Mark every estimate with source and assumptions.
- Treat premium providers as optional connectors, not core dependencies.

## Phase Model

### Phase A: Foundation Upgrade
Goal: make the current app structurally ready for V3.

Deliver:
- multi-artist data model
- releases layer
- declaration entity separated from works
- provider account abstraction
- async job model

### Phase B: Rights and Catalog
Goal: manage publishing, master, declarations, and evidence cleanly.

Deliver:
- artist profiles
- releases
- declarations by organization
- attachments and receipts
- contributor and split management

### Phase C: Analytics and Claims
Goal: search any work, aggregate performance, detect suspicious usage.

Deliver:
- performance search workspace
- platform metrics snapshots
- revenue estimate engine
- detection and claims workflow

### Phase D: Commercialization and Career
Goal: activate releases, smart links, planning, and artist strategy.

Deliver:
- smart links
- pre-save campaigns
- career plans
- milestones and KPIs
- CRM-lite for artist development

## Target Data Model

### Core tenancy
- `labels`
- `label_members`
- `artists`
- `artist_profiles`

### Catalog
- `releases`
- `works`
- `recordings`
- `contributors`
- `splits`
- `work_contributors`
- `recording_contributors`

### Rights and declarations
- `declarations`
- `declaration_items`
- `declaration_attachments`
- `rights_societies`

### Commercial and legal
- `contracts`
- `contract_versions`
- `contract_signers`
- `smart_links`
- `smart_link_destinations`
- `pre_save_campaigns`

### Marketing and planning
- `campaigns`
- `campaign_assets`
- `career_plans`
- `career_milestones`
- `artist_kpis`

### Analytics and finance
- `performance_searches`
- `performance_snapshots`
- `platform_metrics`
- `revenue_estimates`
- `detections`
- `claims`
- `finance_entries`

### Connectivity and orchestration
- `provider_accounts`
- `sync_jobs`
- `provider_runs`
- `webhook_events`

## Schema Changes to Apply First

### 1. Multi-artist
Add:
- `artists(id, label_id, name, stage_name, country, genre, status, created_at, updated_at)`
- `artist_profiles(artist_id, bio, goals, links_json, assets_json, updated_at)`

### 2. Releases
Add:
- `releases(id, label_id, artist_id, title, type, upc, release_date, status, cover_url, created_at, updated_at)`

### 3. Declarations
Add:
- `declarations(id, label_id, artist_id, work_id, recording_id, organization, declaration_type, status, reference, submitted_at, acknowledged_at, evidence_json, notes, created_by, created_at, updated_at)`

### 4. Provider layer
Add:
- `provider_accounts(id, label_id, provider_key, status, config_json, last_sync_at, created_at, updated_at)`
- `sync_jobs(id, label_id, provider_key, entity_type, entity_id, job_type, status, payload_json, scheduled_at, started_at, finished_at, error_text)`

## Provider Abstraction

Use a provider directory structure:

```text
src/providers/
  analytics/
    spotify.js
    youtube.js
    musicbrainz.js
    mock.js
  declarations/
    sacem.js
    adami.js
    mock.js
  smartlinks/
    local.js
    linkfire.js
```

Rules:
- one adapter per provider
- same normalized output per provider family
- every provider returns source metadata and timestamps
- `mock` providers exist for local dev and test mode

## API Roadmap

### New endpoints

#### Artists
- `GET /api/artists`
- `POST /api/artists`
- `GET /api/artists/:id`
- `PATCH /api/artists/:id`

#### Releases
- `GET /api/releases`
- `POST /api/releases`
- `GET /api/releases/:id`

#### Declarations
- `GET /api/declarations`
- `POST /api/declarations`
- `PATCH /api/declarations/:id/status`
- `POST /api/declarations/:id/attachments`

#### Analytics
- `POST /api/analytics/search`
- `GET /api/analytics/searches`
- `GET /api/analytics/searches/:id`

#### Smart links
- `GET /api/smart-links`
- `POST /api/smart-links`
- `POST /api/smart-links/:id/clicks`

#### Career
- `GET /api/career-plans`
- `POST /api/career-plans`
- `POST /api/career-plans/:id/milestones`

#### Jobs
- `GET /api/jobs`
- `POST /api/jobs/:id/retry`

## UI Roadmap

### Navigation
Keep the current shell and add:
- Artists
- Releases
- Declarations
- Analytics Search
- Smart Links
- Career

### Detail improvements
- artist switcher/filter across all sections
- release-centric view for launch operations
- declaration board with statuses and evidence
- analytics search form with result table and snapshots
- smart link card with destinations, QR code, and clicks
- career board with milestones and KPIs

## Sprint Plan

### Sprint 1: Multi-artist and releases
Deliver:
- schema for `artists`, `artist_profiles`, `releases`
- repository methods
- API routes
- UI sections for artists and releases
- tests for auth + CRUD access

Acceptance:
- one label can manage multiple artists
- every release belongs to one artist
- dashboard can filter by artist

### Sprint 2: Declaration engine
Deliver:
- schema for `declarations`
- declaration statuses and evidence
- organization enum and declaration type enum
- UI declaration board
- tasks auto-created on validation or follow-up

Acceptance:
- declarations are no longer mixed with works
- each declaration shows organization, status, reference, and proof

### Sprint 3: Analytics search
Deliver:
- performance search schema
- search form with period and platform filters
- mock provider aggregation
- normalized result table
- revenue estimate engine with assumptions

Acceptance:
- user can search a title across providers
- UI shows source, metric, timestamp, and estimated revenue ranges

### Sprint 4: Claims and detections
Deliver:
- `detections` entity
- link detections to recordings and claims
- qualification workflow
- follow-up task creation

Acceptance:
- user can distinguish raw detection from legal claim
- unauthorized cases are visible and actionable

### Sprint 5: Smart links and pre-save
Deliver:
- `smart_links` schema
- local smart link generator
- click tracking
- QR generation
- pre-save campaign entity

Acceptance:
- each release can have a smart link and tracked destinations

### Sprint 6: Career planning
Deliver:
- `career_plans`, `career_milestones`, `artist_kpis`
- copilote prompts specialized for strategy
- timeline UI

Acceptance:
- each artist can have a plan with milestones and tracked KPIs

## Copilote Evolution

Current copilote already supports:
- locale
- current section
- short history
- optional context entity

Extend it in V3 with:
- artist-aware summaries
- release-aware suggestions
- declaration risk checks
- analytics commentary
- career plan drafting

Do not add external LLM calls in the browser.

## Revenue Estimate Rules

Every estimate must carry:
- provider/source
- metric timestamp
- rate assumption
- low/high estimate
- currency
- confidence note

Never display a single definitive payout number without assumptions.

## Risks
- provider access delays for premium analytics vendors
- legal sensitivity around declarations and revenue estimates
- scope explosion from CRM, tour manager, accounting, and mobile

## Deferred Features
Keep out of the first execution wave:
- full mobile apps
- full accounting/FEC
- tour manager
- enterprise white-label
- complete Next.js/Supabase migration

## Recommended Build Order in This Repo
1. Add artists and releases
2. Add declarations
3. Add analytics search with mock providers
4. Add detections
5. Add smart links
6. Add career plans
7. Add provider accounts and sync jobs
8. Add premium provider integrations

## Immediate Next Task
Start Sprint 1 in the current codebase:
- extend schema
- seed demo artists/releases
- add artist/release routes
- update dashboard and UI sections
- add CRUD tests
