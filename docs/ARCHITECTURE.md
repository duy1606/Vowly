# Vowly Architecture
Feature-based + template-based.

```text
BrowserRouter
  ├── CatalogPage
  └── WeddingRoute
      ├── useWedding → wedding.service → JSON (local / R2 public)
      ├── WeddingLayout (envelope, navigation, audio)
      └── lazy TemplateRegistry
          ├── Invitation
          ├── Gallery
          └── Guestbook (VIP only)
```

- app: router and global bootstrap
- features: page-level business logic (catalog, invitation, gallery, guestbook)
- templates: registry + lazy template components and theme variants; replace individual wrapper with a custom layout when ready
- shared: data contracts, fetch adapter, wishes adapter, hooks and reusable components
- layouts: shell around wedding pages
- styles: Tailwind v4 + global design tokens and CSS

## Production boundaries
- Only published, non-sensitive content belongs in R2 public storage. Never use front-end feature flags or expiry checks as confidentiality controls.
- Configure R2 CORS, cache invalidation and server-side publication / expiry controls.
- VIP guestbook currently uses localStorage. Implement Cloudflare Worker API + D1 + moderation/rate limiting + Turnstile to synchronize between devices.
- No real payment, admin portal, RSVP, or bank QR is included by design.
- Per-invitation Open Graph previews may require a Worker returning appropriate HTML metadata.
