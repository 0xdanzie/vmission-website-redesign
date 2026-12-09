# Vmission Backend — Database Foundation

## Current Scope

This backend currently contains the database foundation for the Vmission CMS.

It includes:
- Prisma 7 schema and MariaDB adapter configuration.
- Database migrations.
- Shared authentication and CMS content data models.
- Generated Prisma Client (created locally during setup).
- Database connection smoke test.

This is a database foundation, not a completed backend API.

Not implemented yet:
- API routes and controllers.
- Authentication and authorisation endpoints.
- OpenAPI specification.
- Media upload endpoints.
- Public website read APIs.
- Express server entry point.

## Requirements

Tested development environment:
- Node.js 24.22.3
- npm 12.2.3
- MariaDB-compatible database
- Git

## Installation

Run commands from this directory (`backend/`):

    npm install

## Environment Configuration

Copy the example environment file:

    cp .env.example .env

Configure your local MariaDB credentials.

Prisma CLI variables:
- DATABASE_URL: Main development database URL.
- SHADOW_DATABASE_URL: Separate disposable shadow database URL.

Application adapter variables:
- DATABASE_HOST: Database hostname.
- DATABASE_PORT: Database port (default 3306).
- DATABASE_USER: Database username.
- DATABASE_PASSWORD: Database password.
- DATABASE_NAME: Database name.

Keep both connection configurations consistent. The shadow database must be separate and disposable.

Never commit `.env` or real credentials.

## Prisma Commands

Generate Prisma Client:

    npm run db:generate

Validate Prisma schema:

    npm run db:validate

Apply development migrations:

    npm run db:migrate

Only run migrations against your own development database, never production or a shared database.

## Database Connection Test

Start MariaDB, configure `.env`, then run:

    npm run db:test

This checks database connectivity and reports the server version, selected database and connected user. It is not a complete automated test suite.

## Scripts

| Script | Purpose |
|---|---|
| db:generate | Generate Prisma Client |
| db:validate | Validate Prisma schema |
| db:migrate | Run development migrations |
| db:test | Test database connectivity |
| typecheck | Run TypeScript checks |
| build | Compile TypeScript |
| dev | Placeholder until server entry point exists |
| start | Placeholder until server entry point exists |

There is currently no automated test suite configured.

## Schema Notes

### Default language

The languages.is_default field does not have a database-level unique constraint. Multiple rows can currently be marked as default. Application logic must ensure that only one active default language is selected.

## Generated Client

The Prisma generator outputs the client to:

    src/generated/prisma

This directory is generated locally and excluded from Git.

Regenerate it after schema changes:

    npm run db:generate

## Development Status

The current milestone is the database foundation. API implementation, authentication flows, media handling and public website integration are future work.
