# Agent 365 | Trust Console

Final Draft 4 — complete interactive static demo.

## Open immediately

Download and extract this folder, then **double-click `index.html`**.
No server, installation, credentials, or internet connection is needed to run it.
Keep the file extension `.html`. Your browser may require confirmation before opening a downloaded file.

## Included files

- `index.html`: ready-to-open final draft; all CSS, JavaScript, and logos are embedded.
- `source/index.template.html`: editable HTML, styles, demo data, and JavaScript.
- `assets/`: original supplied Claude, CrewAI, and OpenAI logo images used by the build.
- `scripts/build.cjs`: creates the standalone HTML from the source template.
- `package.json`: pinned build dependencies.
- `vercel.json`: static hosting configuration; publishes only the generated `public/` directory.

The Agent 365 logo is inline SVG in the source.

## Preserved features

- All four views: Trust Console, Contract Intelligence, Supplier Risk, ERP Provisioning.
- Existing engagement data, agent filters, text search, row selection, and inspector close action.
- Identity, Observability, Governance, and Security single-open accordion cards.
- Existing CSV export, tooltips, notifications, chat forms, suggested prompts, and simulated replies.
- Fixed chat page layout with scrolling confined to the center conversation.
- Professional light-blue user bubbles and logo-gradient New chat and Send buttons.
- Orange-outline Approve with changes, red-outline Reject, and green Approve all buttons.
- Simplified headers, matching SDK logos, bold Agent 365 SDK, and job titles beneath user names.
- Responsive layout, keyboard-accessible accordion controls, and reduced-motion support.

## Edit and rebuild

Node.js 20 or newer is recommended.

```sh
npm install
npm run build
```

Edit `source/index.template.html` and rebuild. The build writes `index.html` for local use
and `public/index.html` for hosting. Do not edit only the generated HTML if you intend to rebuild later.
The source template is build input; open `index.html`, not the template.

## Deploy to Vercel

1. In Vercel, choose **Add New > Project** and import `moulidharanh/Agent365`.
2. Use the repository root as the Root Directory. Vercel reads `vercel.json`.
3. Deploy. The build command is `npm run build` and the output directory is `public`.
4. Share the deployment's actual URL with your team.

No environment variables, database, or API keys are required.
If Vercel's deployment protection is enabled, your teammates must have access
or you must adjust the protection settings before sharing.

## Demo boundaries

This preserves the approved draft, not a new production backend.
Chats use canned demo replies; approval buttons and New chat display the existing notifications.
Search in chat history and the static history entries retain their original draft behavior.
The console filters/search, row inspector, and CSV export run locally.
There is no authentication, persisted chat history, real approval execution,
or connection to Microsoft Entra, SAP, ServiceNow, Purview, or other displayed systems.
Reloading resets in-memory demo changes.

The repository contains the final draft only; earlier Draft 3 files remain untouched.
