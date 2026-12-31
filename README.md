# Our first New Year

A seven-scene, mobile-first surprise for 2027. The invitation waits for a tap. Four scenes play in sequence, followed by a celebration that waits for a second tap. The final letter scrolls normally and ends with a link to the photo album.

## Run locally

Use Node.js 22.17 or a compatible newer LTS release and npm. Open a terminal in the folder containing this README and `package.json`.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000) or the address printed in the terminal. Press Ctrl+C to stop the server. Dependencies are already installed in the original workspace, so you can skip `npm ci` there.

## Make it personal

Edit [src/config/surprise.ts](src/config/surprise.ts). The defaults are ready to use.

- Change `recipient`, `sender` and `year` at the top. The invitation, greeting, date, year references and signature use those values.
- Edit `invitation.heading` and set `invitation.accent` to the last words you want in italic rose lettering. Use an empty accent for a single style.
- Edit the story in `scenes`, the New Year reveal in `celebration` and the complete note in `letter`.
- **Our Memories So Far** opens a separate page at `/memories` from the end of the letter. The photos play in order once, with six seconds per picture. Swipe, tap the arrows or use the left and right keys to step through the album. Manual navigation pauses playback. Reduced motion starts paused. The return link brings you back to the open letter.
- On the last photo, **Replay Photos** starts the album again. **Restart Surprise** returns to the opening invitation. Both keep the music playing and preserve the mute setting.
- Edit `memories.photos` in the configuration to change the order, month labels, captions or accessible descriptions. Each file name points to a WebP in `public/memories/`. The current photos are web copies with camera metadata removed. Anyone with the public URL will be able to see and download them after deployment.
- Every slide uses the first photo’s 3:4 portrait frame. The browser crops the edges to fit. Set a photo’s optional `focus` to a CSS `object-position` value such as `"center top"` to keep the top in view. The default is centered.
- Set `audioEnabled` to `false` to omit the music and sound button. With music enabled, the first tap starts a quiet original Web Audio piece. Tap the speaker to mute or restore it. Browsers without Web Audio continue silently.
- Timings are in milliseconds. Each line's `at` is relative to its own scene's start. Each scene's `duration` includes its exit fade. Leave enough time after the last line for it to appear and be read. `reveal`, `fade`, the invitation and celebration delays and `letter.openingDuration` control the other transitions.

The site uses Next.js App Router, TypeScript, Tailwind CSS, local Fontsource fonts, SVG, CSS and Canvas. It has no backend, analytics, user accounts, remote media or required environment variables. The reduced-motion setting shows each scene's text together and removes animated effects. **Previous** and **Next** move between scenes without interrupting the music. On the letter, **Previous** is at the top left. Tab and Enter or Space operate the controls.

## Check and build

```sh
npm run typecheck
npm run lint
npm run build
```

Next.js writes [the static export](https://nextjs.org/docs/app/guides/static-exports) to `out/`. Serve that directory at the root of an HTTP or HTTPS site. Opening the HTML file directly from disk will break the asset paths. Rebuild and redeploy after personalization.

## Publish when ready

From this project folder, run the [Vercel CLI](https://vercel.com/docs/cli/deploy).

```sh
npx vercel --prod
```

Sign in when prompted, choose your own account and a new project, accept the current directory and the Next.js defaults. This publishes the site. Alternatively, push this folder to your own private Git repository and import it as a [Next.js project on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs). The project root must contain `package.json`.

Copy the stable production HTTPS address from the project. Open it on a phone while signed out to confirm the invitation works without a login. The page requests `noindex, nofollow`. Anyone with the public URL can read the entire story, including the letter.

## Print the QR code

Use the real production URL after deployment. In PowerShell, run the following in this folder and paste the address when prompted.

```powershell
$url = Read-Host "Paste your deployed HTTPS URL"
npm run qr -- "$url"
```

The script encodes the address locally with high error correction. It writes or replaces `surprise-qr.png` in this folder at 2048 × 2048 pixels. It does not contact a QR service or check whether the link is live. Keep the white border intact. Scan the printed code on a phone before giving it to her. If the address changes, regenerate the code.

## Final phone check

1. Scan the code with mobile data on and verify that the invitation waits silently.
2. Open the surprise. Check the sound button and allow about 48 seconds for **One Last Thing...** to appear.
3. Open the letter, scroll to the signature and tap **Our Memories So Far**.
4. On the last photo, tap **Restart Surprise** and check that the music continues through the invitation.
