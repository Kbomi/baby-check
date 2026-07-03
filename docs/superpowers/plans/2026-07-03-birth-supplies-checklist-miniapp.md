# Birth Supplies Checklist Miniapp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a small static birth supplies checklist miniapp from the approved spec and research data.

**Architecture:** The app is backend-free. A static HTML page loads the existing JSON checklist, pure JavaScript helpers filter items and calculate progress, and the browser stores selected profile plus checked item ids in `localStorage`.

**Tech Stack:** HTML, CSS, browser JavaScript modules, Node built-in test runner.

---

## File Structure

- Create `package.json`: scripts for test, syntax check, and local serving.
- Create `src/checklist.js`: pure checklist filtering, sorting, progress, and share text helpers.
- Create `tests/checklist.test.mjs`: Node tests for the pure helper behavior.
- Create `index.html`: static app shell.
- Create `styles.css`: Toss-inspired mobile-first UI.
- Create `app.js`: browser state, rendering, interactions, and localStorage persistence.
- Create `.gitignore`: keep generated/system files out of git.

## Tasks

### Task 1: Checklist Logic

- [ ] Write tests in `tests/checklist.test.mjs` for condition matching, importance/category filtering, progress, and share summary.
- [ ] Run `npm test` and verify the tests fail because `src/checklist.js` does not exist yet.
- [ ] Implement `src/checklist.js` with `filterChecklistItems`, `calculateProgress`, `sortChecklistItems`, and `createShareText`.
- [ ] Run `npm test` and verify the tests pass.

### Task 2: Static App UI

- [ ] Create `index.html`, `styles.css`, and `app.js`.
- [ ] Load `data/birth-supplies-checklist.json`, render setup chips, progress, tabs, category filters, expandable checklist rows, reset, and share.
- [ ] Persist profile and checked ids in `localStorage`.
- [ ] Run `npm run check` to verify JavaScript syntax.

### Task 3: Local Verification And Git Setup

- [ ] Serve the app locally with `npm run serve`.
- [ ] Open the app in a browser and verify first screen, filtering, checking, expanding, reset, and share fallback.
- [ ] Initialize git, add `.gitignore`, connect `https://github.com/Kbomi/baby-check.git` as `origin`, and commit the completed app.
