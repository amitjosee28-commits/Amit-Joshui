# Firestore Security Specification

## Data Invariants
1. Public portfolio readers can view published `projects`, published `articles`, `siteSettings`, `education`, `experience`, and `skills`. Unpublished drafts are restricted strictly to authenticated verified admins.
2. Contact `inquiries` contain PII (`name`, `email`, `message`) and cannot be read, listed, updated, or deleted by non-admin users. Visitors may only `create` inquiries with `status == "new"` and `createdAt == request.time`.
3. Only authenticated verified admins (`email_verified == true` and either bootstrapped owner `hwicbit@gmail.com` or registered in `/admins/{uid}`) may mutate portfolio content or manage inquiries.
4. All document IDs must satisfy `^[a-zA-Z0-9_-]+$` (`<= 128` chars) and every string/array field enforces strict type and length limits.

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated `update` on `/siteSettings/main` attempting to change `ownerName`.
2. Unauthenticated `read` or `list` on `/inquiries`.
3. Contact inquiry `create` with a ghost field `isAdmin: true`.
4. Contact inquiry `create` attempting to forge `status: "reviewed"`.
5. Contact inquiry `create` with oversized `message` (> 4000 chars).
6. Contact inquiry `create` with forged client `createdAt` not matching `request.time`.
7. Non-admin authenticated user creating `/admins/{uid}` to escalate privileges.
8. Non-admin authenticated user reading unpublished `/articles/draft-post`.
9. Non-admin user updating `/projects/p1` with `published: false`.
10. Spoofed email claim where `email_verified == false` attempting admin write.
11. Oversized document ID (`> 128` chars or invalid chars) on `/projects/{id}`.
12. `articles` write with `tags` array exceeding max allowed size (`> 10`).
