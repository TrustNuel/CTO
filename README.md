# MVP Database (Prisma + PostgreSQL)

This repository defines the core MVP database schema using Prisma ORM.

## Setup

1. Create a local `.env` file (see `.env.example`) and set `DATABASE_URL`.
2. Install dependencies:

```bash
npm install
```

3. Apply migrations:

```bash
npx prisma migrate deploy
# or for local dev
npx prisma migrate dev
```

4. (Optional) Seed a sample provider + service:

```bash
npx prisma db seed
```

## Schema Overview

Tables are mapped in Prisma using snake_case column names and plural table names.

### `users`
- Core identity table for both customers and providers.
- `email` is unique.

### `service_providers`
- One-to-one with `users` via `user_id` (unique).
- Holds business profile information.

### `provider_settings`
- One-to-one with `service_providers` via `provider_id` (unique).
- Stores JSON configuration for availability and pricing, plus optional AI prompt customization.

### `services`
- Services offered by a provider (`provider_id`).
- `base_price` is a `Decimal(10,2)`.

### `conversations`
- A conversation between a provider and a customer.
- Indexed by `provider_id` and `customer_id` for common lookups.

### `messages`
- Messages within a conversation (`conversation_id`).
- Supports optional JSON attachments.

### `quotes`
- Quotes produced in a conversation.
- References `conversation_id`, `provider_id`, and `customer_id`.

### `bookings`
- A booking created from a quote (`quote_id` is unique).
- References `provider_id` and `customer_id`.

### `payments`
- Payments associated with a booking (`booking_id`).
- Also references the provider for quick lookup.

### `file_uploads`
- Files uploaded in the context of a provider/customer.
- `provider_id` and `customer_id` are optional (nullable) and indexed.

## Indexing

Indexes are added on frequently queried fields:
- `provider_id` (services, conversations, quotes, bookings, payments, file_uploads)
- `customer_id` (conversations, quotes, bookings, file_uploads)
- `conversation_id` (messages, quotes)
