<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep imported page markup and interactions in its route file, with source CSS and media separate, to preserve capture fidelity.
- Keep homepage presentation in the index route with scoped modern CSS and use Embla for touch-accessible kitchen highlights; this preserves the imported interactions while isolating the redesign.
- Drive homepage entrance effects with IntersectionObserver and honor reduced motion; content remains visible without JavaScript or animation support.
- Validate inquiries with a shared schema and save through a write-only server function; contact details stay private in Cloud management.
- Populate video playback only with genuine supplied student recordings; unavailable entries must not simulate playback.
- Keep supplied gallery media in a browser-safe catalog with CDN pointers, browser-compatible MP4s, and separate posters; this keeps future additions and portable exports straightforward.
- Use Embla Autoplay for kitchen timing and a gallery-scoped visibility coordinator for single-video playback; shared motion/data preferences prevent unsolicited playback for opted-out visitors.
- Keep public academy course and schedule data in a browser-safe shared catalog, with homepage markup in its route; shared values keep fees and course dialogs consistent and testable.
- Save registrations through a validated write-only server function with private photo storage; identity and contact fields must never enter certificate results.
- Verify certificates by exact number in a rate-limited server function and return only certificate fields; academy staff maintain issued records in Cloud, never on anonymous public endpoints.
