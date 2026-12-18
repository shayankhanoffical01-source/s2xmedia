# S2X Media Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Public Read Isolation**: Only published/active CMS content (`site_settings`, `navigation`, `homepage_sections`, `service_categories`, `services`, `portfolio`, `brands`, `statistics`, `industries`, `testimonials`, `offers`, `blogs`, `blog_categories`, `faqs`, `social_links`, `media`) is readable publicly; draft/unpublished docs remain restricted to verified admins (`isAdmin()`).
2. **PII & CRM Lead Isolation**: `inquiries`, `users`, `admins`, and `activity_logs` are strictly protected. Public users may only `create` an `inquiry` with status `'New'` and valid contact fields; public users can NEVER `get`, `list`, `update`, or `delete` any inquiry, user profile, or activity log.
3. **Bootstrapped Verified Admin**: Admin privileges require `request.auth != null && request.auth.token.email_verified == true` AND either membership in `/admins/{uid}` or `request.auth.token.email == 'shayankhanoffical01@gmail.com'`. Unverified email claims or client-supplied role fields are always rejected.
4. **Path Variable & Payload Size Hardening**: Every single-document operation validates `isValidId(id)` (`^[a-zA-Z0-9_-]{1,128}$`) and constrains string/array sizes on writes to prevent oversized payload injection.
5. **Activity Log Immutability**: `activity_logs` are append-only for admins; updates and deletes are denied.

## 2. The "Dirty Dozen" Adversarial Payloads

1. Unauthenticated read (`get`/`list`) on `/inquiries/{id}` -> `PERMISSION_DENIED`.
2. Unauthenticated `update` on `/site_settings/global` -> `PERMISSION_DENIED`.
3. Public inquiry `create` attempting status shortcut (`status: 'Converted'`) -> `PERMISSION_DENIED`.
4. Public inquiry `create` injecting shadow field (`isAdmin: true` or `internalNotes: 'hacked'`) -> `PERMISSION_DENIED`.
5. Public inquiry `create` with oversized `projectDetails` (> 4000 chars) -> `PERMISSION_DENIED`.
6. Unverified email spoofing (`email: 'shayankhanoffical01@gmail.com'`, `email_verified: false`) attempting admin write -> `PERMISSION_DENIED`.
7. Signed-in non-admin user attempting `list` on `/inquiries` -> `PERMISSION_DENIED`.
8. Signed-in non-admin user attempting self-promotion `create` on `/admins/{uid}` -> `PERMISSION_DENIED`.
9. Signed-in non-admin user attempting to `get` another user's `/users/{otherId}` -> `PERMISSION_DENIED`.
10. Public `get` on an unpublished blog post (`published: false`) -> `PERMISSION_DENIED`.
11. Oversized document ID (`> 128 chars` or `../`) on `/inquiries/{id}` create -> `PERMISSION_DENIED`.
12. Attempt to `delete` or `update` an `/activity_logs/{logId}` audit entry -> `PERMISSION_DENIED`.
