# Web Studio frontend

This is a complete React and Vite frontend for the existing Ed backend. It contains the public pages, account forms, customer enquiries and admin dashboard. The catalogue reads your existing records. Any unrelated services already saved there will still appear.

## Run locally

Keep a copy of your current Frontend folder outside the project. Put this Frontend folder beside Backend. Preserve any local-only environment files you need. No new API key or environment variable is required.

Use Node 22.12 or newer. In the Frontend directory run the following commands.

```sh
npm ci
npm run dev -- --port 5173 --strictPort
```

Open http://localhost:5173. Stop any old process using port 5173 first. The supplied server allows this local origin. Opening index.html directly will not start a Vite app.

## Website tour and animations

Keep the entire public folder. The Home page plays public/studio-tour.mp4 only when a visitor opens Watch tour. The video has five chapters, instrumental music and an English caption track in public/studio-tour.vtt. It demonstrates the site with fictional records and example pricing. The team and website imagery illustrate the design concept.

Use src/studio.css to adjust the new visuals and animations. Scroll reveals and movement respect the device’s reduced motion setting. The Services planner can prefill an editable enquiry and select a matching service when a catalogue title matches the suggested project. The dashboard groups messages using the Service line of the enquiry.

## How the site works

- The moon or sun switches themes. The selection stays in the browser.
- Services come from the existing Render endpoint. Categories are inferred from titles because the schema has no category field. Prices and providers are displayed as supplied.
- Choose Details and then Enquire. Sign in or create an account. The selected service is carried into the contact form and appears in the message sent to the existing endpoint.
- Registration uses the token returned by the server. A successful registration signs the customer in.
- An administrator sees Dashboard after signing in. Search accounts and enquiries, edit users or confirm a deletion. The edit screen now sends the same Authorization header as the list when deleting a user.
- The production app talks to your live backend even on localhost. Use the separate offline HTML preview for sample edits and deletions. Use fictional information in the preview. Reload it to reset all sample changes.

## Build and deploy

```sh
npm run lint
npm run build
```

Keep the current Vercel project, domain and Git integration. Use Frontend as the root directory, npm run build for the build command and dist for the output. vercel.json includes the rewrite for direct visits to routes such as /about. Keep your existing backend and its deployment settings unchanged.

The theme styles are in src/index.css and the dashboard table styles are in src/Pages/admin.css. Local images, fonts and font licences are included. Demo accounts and offline preview logic are excluded from the production build.
