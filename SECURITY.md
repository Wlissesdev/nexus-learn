# Nexus Learn — security status

## Current status: scaffold only
This repository is an early prototype. It currently contains a Next.js starter, an unintegrated UI component, a Prisma schema proposal and product documentation. It does not yet contain a working authentication system, a production API, authorization policies, or a deployed user-data service.

Do not use this repository to store real student accounts, passwords, academic records, notes, private course material or personal data until those components are implemented and independently tested.

## Requirements before beta
- Implement authentication with server-side session validation and secure, HttpOnly cookies.
- Enforce object-level authorization for courses, knowledge nodes, progress, flashcards and study rooms.
- Scope every user-owned database record to its authenticated user; test cross-account access denial.
- Use Prisma parameterized queries and validated inputs; never construct SQL from user-controlled identifiers.
- Keep DATABASE_URL and all AI provider credentials server-side; never prefix secrets with NEXT_PUBLIC_.
- Add rate limits, abuse protection, data export/deletion controls, backups and monitoring before public sign-up.
- Treat user notes and study records as private; minimize data sent to third-party AI providers and obtain clear consent.
- Add automated tests and a staging deployment before collecting any real user data.

## Known gaps
- backend/package.json does not declare Prisma or a runnable API.
- frontend scaffold still includes the default Next.js starter page.
- AI service and automated tests are not implemented.
- No production access-control rules or database migrations have been verified.

This document is an implementation gate, not a claim of security certification.
