# Security Specification — Buying Scrap Metal in Medina

## 1. Data Invariants
1. **PII Isolation (`inquiries`)**: Customer pickup requests contain personal names and mobile numbers (`phone`). Public visitors may submit (`create`) an inquiry, but only verified admins (`isAdmin()`) may `get`, `list`, `update`, or `delete` inquiries.
2. **Draft Protection (`cmsPages`, `yardMedia`)**: Unpublished pages/articles (`published == false`) are strictly hidden from public `get` and `list` queries (`resource.data.published == true || isAdmin()`).
3. **Admin Gate (`isAdmin`)**: Admin privileges require `request.auth != null` AND either existence in `/admins/{uid}` OR `request.auth.token.email_verified == true` matching the bootstrapped owner/admin emails. Unverified email tokens are strictly rejected.
4. **Immutable Creation Timestamps**: `createdAt` on `cmsPages`, `yardMedia`, `inquiries`, and `admins` must equal `request.time` on create and remain unchanged (`incoming().createdAt == existing().createdAt`) on update.
5. **Strict Key & Size Enforcement**: Every collection validates required/allowed keys (`hasAll` + `hasOnly`) and enforces `.size()` limits on every string field.

## 2. Dirty Dozen Adversarial Payloads
1. **Unauthenticated Inquiry Read**: Anonymous user attempts `get` / `list` on `/inquiries` -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: User with matching email but `email_verified: false` attempts to write `/siteSettings/main` -> `PERMISSION_DENIED`.
3. **Shadow Status Escalation on Inquiry Create**: Anonymous visitor submits inquiry with `status: "completed"` instead of `"new"` -> `PERMISSION_DENIED`.
4. **Ghost Field Injection**: Visitor submits inquiry with extra field `isVerified: true` -> `PERMISSION_DENIED`.
5. **ID Poisoning**: Attacker attempts `create` at `/inquiries/<1500-char-id>` -> `PERMISSION_DENIED`.
6. **Draft Article Leak**: Public visitor queries `/cmsPages` without `where('published', '==', true)` or gets unpublished doc -> `PERMISSION_DENIED`.
7. **Timestamp Forgery**: Admin/visitor sets `createdAt` to a backdated client timestamp on create -> `PERMISSION_DENIED`.
8. **Immutable CreatedAt Tampering**: Update alters `createdAt` on an existing `cmsPages` document -> `PERMISSION_DENIED`.
9. **Non-Admin SEO Hijack**: Signed-in non-admin user attempts `update` on `/pageSeo/home` -> `PERMISSION_DENIED`.
10. **Non-Admin Rate Manipulation**: Signed-in non-admin user attempts `update` on `/scrapRates/copper` -> `PERMISSION_DENIED`.
11. **Self-Assigned Admin Role**: Signed-in non-admin user attempts `create` at `/admins/$(uid)` -> `PERMISSION_DENIED`.
12. **Oversized Payload Attack**: Attacker submits a 2MB string in `details` or `contentEn` -> `PERMISSION_DENIED`.
