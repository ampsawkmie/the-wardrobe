# The Wardrobe · Phase 1
A private, local-first wardrobe preview. No accounts or personal wardrobe records are included in source. Sample garments are illustrative and never saved in the private catalogue. The generated garment contact sheet is tinted at render time with SVG colour matrices; these are representative templates, not photos of actual garments. Real uploaded files are read locally, reduced to JPEG with metadata stripped and stored in IndexedDB. The preview does not remove backgrounds automatically.

## Use
Quick Add lets you set a garment type and select several colours, generating one record per selected colour. Add a real photo for a distinctive garment; photos and editing are single-item. Optional fields include pattern, occasion and location. The sample look is a design illustration. Favourites and optional wear logging are local. Search and filters work across category, colour, occasion, favourite status and last-worn sorting. Recently removed items can be recovered.

## Data
IndexedDB stores real records only. Export wardrobe creates a complete JSON file, including photo data; import previews and merges only unseen IDs. It is not yet an automatic cloud backup. Do not bulk-catalogue irreplaceable photographs in the preview until recovery is tested. GitHub Pages deployment and private automatic backup remain planned phases. The app preview and later GitHub site are separate browser origins; export/import will migrate data.

## Deploy
Static files live in dist/. No build dependency.

## Phase 2 · 0.2.0
Quick Add now includes Paste list and Batch photos. A plain list accepts category-colour groups, one garment per line, and quantities; all parsed suggestions are reviewed before saving. Possible already-owned matches are deselected for review, not deleted. Unknown types and colours remain explicitly unclassified. Up to 20 real photos can be prepared at once and reviewed with editable category, colour, pattern, name, location and occasion. The 4:5 photo framing tool adjusts zoom and positioning locally; it does not replace patterned garments with AI images or remove backgrounds. A bulk edit applies shared details only to selected rows. All final records retain stable IDs and existing Phase 1 catalogue and backup state.

## Phase 3 · 0.3.0
Outfits tab provides deterministic suggestions from available pieces, ranked by colour, pattern, occasion and optional wear recency. Shoes and layers are optional; no missing items are invented. Build or edit a flat-lay combination, save named looks, favourite and mark an outfit worn; the latter updates its included garments. Saved outfits reference garment IDs and remain recoverable if an item is temporarily removed. The previous schema 1 backup stays compatible: outfits are an optional collection, empty in older files. More → Import backup or list accepts a separate prepared-intake JSON (schema 1, format the-wardrobe-intake) with review, duplicate safeguards and stable identifiers. New denim template and additional colour shades. Personal import files are not included in site source.

## 0.3.1
Added sleeveless, puffer, and contrast-collar jacket templates. Prepared photo imports can explicitly attach a photo to an existing matching item that does not yet have a photograph. The review keeps likely duplicates unselected; the confirmed photo-only update preserves IDs, reading/wear history, metadata, and outfit references. Reimporting the same photo skips it. All user photographs and garment lists stay outside hosted source.

## 0.3.2
Boots and lace-up shoes are first-class footwear categories, available to filter and use in outfits. Photo imports preserve the supplied images. New footwear categories without a photo show an honest add-photo placeholder.

## Phase 4 · 0.4.0
The static shell and garment assets are cached by a scoped service worker; the catalogue, photos and saved outfits remain in IndexedDB. Once online installation succeeds, the app works without a network connection, including local edits. Browser or OS storage may still be deleted. The manifest includes iPhone and PWA icons.

### Private backup
1. Create a dedicated **private** GitHub repository named `the-wardrobe-data`, initialize it with a README, keep Pages disabled, and keep the repository private.
2. Create a fine-grained personal access token scoped ONLY to that private repository with Contents read/write. Enter it directly in More → Connect GitHub. Never commit, email, paste into chat, or otherwise share your token.
3. Connect & check, then Back up now. The app verifies privacy before writing, separates photos into content-addressed bounded files, preserves the catalogue, outfits and removed pieces, and atomically adds a non-forced Git commit. It retrieves and validates the committed data before showing Verified. Changes are subsequently backed up automatically while connected and online. The token is held in memory only; after a full close/reload reconnect. Offline edits stay local until a connected backup succeeds.
4. A changed remote snapshot blocks ordinary writes. Review remote verifies the contents and shows counts. Restore verified backup first saves the previous local state in a separate IndexedDB recovery record. It then restores photos, outfit IDs, wear history, favourites and deleted pieces. The local rollback can be reviewed from Recovery & portability. Git history retains earlier snapshots; keep the data repository private.
5. On a fresh installation connect to the same private repository and Review remote → Restore verified backup. Confirm counts before deleting the old installation. Do not use a public repository for personal data. Optional manual export remains available.

### GitHub Pages
The deployable public CODE ONLY distribution is the contents of dist/, plus .nojekyll at repository root. Do not upload your personal JSON backups or photos to it. On GitHub create a separate public repository `the-wardrobe`. Upload the extracted site files (index.html at root and assets folder intact). In Settings → Pages, select Deploy from a branch, main, /(root), Save. Open the announced Pages URL in Safari, then Share → Add to Home Screen. Before migrating from the private preview to a new URL, verify the private backup in the old app; restore in the new app and compare counts. Do not clear old data until that recovery is verified. No ChatGPT authentication is required by this build.

## 0.4.1 · Remember this device
A trusted personal device can opt in during More → Connect GitHub (or Remember this device if already connected). Only then is the repository-scoped credential encrypted using a non-extractable AES-GCM CryptoKey stored alongside ciphertext in the device's IndexedDB, separate from wardrobe records. On app startup or return online, the app attempts to reconnect; automatic backup resumes only after the remote snapshot and repository privacy checks. The pause setting persists. An expired credential or changed remote requires attention. Forget & disconnect removes the saved connection without touching clothes, photos or remote backup. This is protection at rest, not a password vault: scripts from the same origin and an unlocked browser can still use the credential. Do not enable on shared devices; revoke the token in GitHub for a lost or compromised device. If the browser cannot retain the key, use the session-only connection. Backups cannot run when iOS has completely suspended the web app; it catches up when reopened and online. No personal data or token belongs in the public code repository.

## Phase 5 · 0.5.0
The Daily Edit adds a distinctly ink-blue, copper and plum editorial palette, a mobile-first full-look hero, an improved lookbook, optional preferred name, occasion and layer preference, and daily rotation picks. The outfit scorer uses garment types, occasion, colour harmony, pattern balance, recent wear, layer preference and diversity across suggestions. Shoes/outerwear are included when suitable and owned. It never invents pieces and does not infer weather. The import screen shows per-category selected counts and a top-level Add button; known prepared aliases can safely attach a photo to a matching template without overwriting history. Category chips show saved counts independent of active filters. Personal preferences are optional schema-1 fields and participate in the existing private backup. No private photographs, catalogue entries or credentials are part of this public distribution.

## Phase 6 · 0.6.0
Safe automatic device sync checks the dedicated private GitHub repository when the remembered connection opens, on return online and periodically while visible. A clean device receives a verified newer snapshot, preserving its previous local catalogue. Independent edits to pieces/outfits on both devices merge using the last verified common record fingerprints. Conflicting edits pause for a user decision; no remote commit is forced, and a local recovery copy is preserved. A device without a common baseline must review its first merge. Both device sync and automatic uploads can be paused. Photos, credentials and sync fingerprints are not in public source; the device credential is never included in any backup. Web apps cannot perform reliable background sync after iOS suspends them. 
Laundry is a temporary availability flag (not deletion). It excludes pieces from suggestions and new outfit choices, and is preserved in backups. Favouriting or logging a saved look gently influences suggestions without requiring daily logging. Mobile visual layouts, collection-derived palette, clearer sync status, brand icon and asset reuse during safe app updates complete the finish.

## 0.7.0 — iPhone edition
- A simplified, private backup panel prioritizes automatic backup and verified counts. It does not automatically pull or overwrite a different remote catalogue. Matching verified content can safely refresh metadata; different records require explicit review and recovery or merge.
- Weather-aware layers use a fixed Shillong city forecast from Open-Meteo (no GPS, no wardrobe information or credentials sent). Turn weather off in Settings; a manual layer choice always takes precedence. Offline or stale weather never masquerades as a current forecast.
- Tap an overlooked piece to curate outfits around it; quick College, Going out, Casual and other occasion choices, compact photo-led closet, least-worn and favourite filters.
- Updates preserve the existing IndexedDB catalogue, photos and private backup connection. Do not delete the app or clear Safari data. Open online and reopen after the shell update; More displays the release number.

## 0.8.0 — The Fitting Room
- Mix a daily suggestion or saved outfit one slot at a time, with swipe and accessible previous/next controls. Colour, occasion and available wardrobe pieces inform the order. Other slots never change during a swap. Save a new look, mark it worn, or open the existing editor to name and fine-tune it.
- Photo-first gallery with consistent neutral frames and larger previews. The fit/fill control changes presentation only; original photos, identifiers and backups are unchanged.
- The considered closet: distinguish pieces actually logged within 30 days, older logged wears and missing wear logs. Versatility is an estimate based on combinations and saved outfits, never a claim of actual wear frequency. Before-you-buy checks actual recorded clothes by category, colour and pattern.
- No new cloud service or data-entry requirements. The existing verified private backup and catalogue storage remain unchanged.

## 0.9.0 — Your week, styled
- Pin tomorrow’s outfit from suitable suggestions, the fitting room, or an existing saved look. A valid plan appears first on its date; unavailable garments prompt review instead of silently changing the plan. Pinning does not mark garments worn.
- Generate five upcoming weekday looks for college. Existing plans are preserved; the rotation reduces repeated pieces where possible. Pin one or all unplanned days. Future plans use the chosen layer preference and can be adjusted to the live weather on the day.
- “Not my style” gently de-prioritises similar combinations and strongly avoids a disliked exact outfit when alternatives exist. The preference is undoable and can be cleared without changing clothes, favourites, or wear history.
- Plans and bounded stylist feedback are backward-compatible optional schema-1 fields and included in private backups. Older catalogues migrate without altering clothing, photos, saved outfits or remembered credentials.

## 0.9.1 — Safe app updates
- More → Check for updates reads the live version rather than trusting the old offline shell. If a new release finishes downloading, the app offers Apply update and reopen. A ready-update banner also appears.
- The app checks on launch or return online, and can reopen a saved, idle screen without user interaction. It will not reopen during an edit, backup, or local revision mismatch. The controller must confirm the new version before reopening.
- Cached shell assets are verified against the release's expected SHA-256 hashes before the new service worker activates. Incomplete or mismatched releases leave the previous shell active. Local wardrobe data, photos, plans and private backup credentials are never cleared.
- GitHub's signed release workflow still controls when a new version is published; the app updater applies published releases only.
