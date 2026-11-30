# GAMEEST legal release standard

Research baseline: 2026-11-30. This is an engineering checklist, not legal approval.

## Official platform references
- Google Play User Data: https://support.google.com/googleplay/android-developer/answer/10144311
- Apple review guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple account deletion: https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/
- Meta privacy: https://developers.meta.com/vr/policy/privacy-policy/
- Meta data use: https://developers.meta.com/vr/policy/data-use/
- Amazon privacy: https://developer.amazon.com/docs/policy-center/privacy-security
- Amazon labels: https://developer.amazon.com/docs/app-submission/appstore-privacy-labels
- Amazon deletion disclosures: https://developer.amazon.com/docs/app-submission/user-account-and-data-deletion
- Palm Store: verify developer-console agreement before release; Transsion's own privacy notice is not the developer agreement.

## Release gates
Maintain separate website notice and app-specific notices, using public HTTPS HTML URLs accessible without authentication or geographic restrictions. Noindex is acceptable for direct access; it is not access control. Do not submit draft URLs to stores. Retain previous approved policy versions.

For each app and platform build, record exact app identity, publisher/controller, package ID, version, audience and regions, SDK names and versions, data categories, collection methods, purposes, recipients, permissions, tracking, consent, retention, deletion mechanisms, security practices, international transfers, applicable user rights, processor terms, purchases and subscriptions. Unknown values block legal approval; never infer no collection from an offline label.

Match Google Data Safety, Apple App Privacy, Amazon privacy questionnaire, and Meta declarations to actual binary and SDK behavior. Verify Palm Store requirements separately. For account creation implement discoverable in-app deletion and external request path where required. Test deletion including processor data and permitted retention exceptions. For Meta ensure correction, deletion and vulnerability reporting processes. Verify consent withdrawal and ATT when applicable, child-directed app requirements, and SDK settings. No privacy wording substitutes for working features.

## Terms review
Confirm licence, ownership, age eligibility, purchase and refund rules, subscriptions, virtual goods, conduct, termination, consumer protections, liability limits, applicable law and dispute procedures with qualified counsel. Check Apple standard/custom EULA rules and store-specific agreements. Do not assert a governing jurisdiction or registered entity without confirmation.

## Website release
Confirm hosting logs, cookies, analytics, email provider, retention schedule and controller identity. Establish a monitored privacy contact and tested request workflow. Keep existing legal routes draft/noindex until approved; do not represent drafts as compliant. Production release requires owner approval and legal review of applicable jurisdictions.
