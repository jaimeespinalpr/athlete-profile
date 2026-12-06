# Athlete Profile
Independent static wrestling athlete questionnaire. Source questionnaire: [Wrestling Performance Lab](https://github.com/jaimeespinalpr/wrest8858), original field IDs, labels and options extracted from its Athlete Profile form. 56 main questionnaire fields, 69 total fields (excluding original photo controls and role selector; role is chosen during registration).

## How it works
- Register as Athlete or Coach with username and exactly four digits.
- Athlete edits their own questionnaire. Coach can create, view, edit local profiles or import athlete JSON exports.
- English/Spanish; training, competition and coaching sections; print to PDF; JSON export only by explicit action.
- GitHub Pages serves static assets. There is no backend, no Firebase/Supabase and no remote user database. **Do not commit or upload athlete responses or PINs to GitHub.**
- Local browser storage is device- and browser-specific, not synced; clearing it deletes local profiles. The PIN is a convenience only, not a security boundary. A shared device or local browser access exposes data. Use fictional/non-sensitive data for testing; do not collect real sensitive data on shared computers. Exported files may contain personal information; share privately only.
