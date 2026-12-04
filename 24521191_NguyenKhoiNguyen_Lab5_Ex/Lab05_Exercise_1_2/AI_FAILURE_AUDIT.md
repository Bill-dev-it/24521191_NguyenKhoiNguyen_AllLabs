# AI Failure Audit — Lab05 Exercise 1.2

**Integrity:** No actual Exercise 1.2 incident has been observed yet. The categories below are risks to check, NOT fabricated error reports. Add an observed issue only after reproduction and a real fix.

## 1. Context
This exercise inherits a working Reels frontend from Exercise 1.1 and adds an Express 5 / Mongoose 8 API to update endorsement counters atomically.

## 2. Expected vs Actual

| Requirement | Expected | Actual | Status |
|---|---|---|---|
| Express 5 API | GET/PATCH, async errors | Pending local execution | PENDING |
| Mongoose schema | Number default 0 min 0 | Template implemented; not connected yet | PENDING |
| Atomic update | `$inc` +1, no lost increments | Test requires local MongoDB | PENDING |
| 400 / 404 | Invalid/missing ObjectId | Tests defined | PENDING |
| Frontend Endorse | Server state shown | Pending browser verification | PENDING |
| Reels regression | Only one visible clip playing | Pending browser verification | PENDING |

## 3. Potential AI issues to audit

| ID | Classification | Risk | Detection | Corrective principle |
|---|---|---|---|---|
| EX1.2-R01 | Potential | AI models endorsements as String | Schema inspection / increment test | Use numeric Mongoose path |
| EX1.2-R02 | Potential | AI uses read-modify-write, drops concurrent updates | 30 parallel PATCH and DB delta | `$inc` in one database command |
| EX1.2-R03 | Potential | AI claims `runValidators` validates `$inc` | Mongoose 8 docs | Note validator limitation; only allow +1 |
| EX1.2-R04 | Potential | AI passes local string IDs (`reel-001`) to findByIdAndUpdate | HTTP 400 | Use GET-returned Mongo ObjectId `_id` |
| EX1.2-R05 | Potential | AI puts MongoDB URL/credentials in Vite app | Git search | Keep server-only `.env`, no secrets in frontend |
| EX1.2-R06 | Potential | AI tests concurrency against demo database | Inspect test URI | Dedicated `lab05_reels_test` DB |
| EX1.2-R07 | Potential | AI removes observer cleanup during frontend patch | Scroll and unmount check | Preserve `disconnect()` + `pause()` |

## 4. Observed issue template
```text
ID:
Classification: OBSERVED
Date:
File and line:
AI-generated faulty code / assumption:
Reproduction command and actual output:
Root cause:
Minimal fix:
Verification after fix:
Commit hash (real only):
```

## 5. Verification matrix

| Check | Actual result | Status |
|---|---|---|
| `server/npm test` | Not run | PENDING |
| 30 PATCH concurrency | Not run | PENDING |
| frontend `npm run test` | Not run | PENDING |
| frontend `npm run lint` | Not run | PENDING |
| frontend `npm run build` | Not run | PENDING |
| frontend Endorse UI | Not run | PENDING |
| `.env` excluded from git | Not checked | PENDING |

## 6. Engineering lessons (after checks)
- A numeric schema does not alone prove atomicity.
- A one-document `$inc` update avoids lost updates; it does not guarantee one vote per human.
- Source code and evidence should distinguish demonstration assets from genuine esports evidence.
