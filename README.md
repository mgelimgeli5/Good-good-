# Make Your Day — consent-based selfie page

This starter project takes one selfie only after the visitor:
1. reads the notice explaining that one selfie will be emailed to `romakiladze251@gmail.com`;
2. checks the agreement box and presses **Agree & start camera**; and
3. grants the browser's camera permission.

It then shows a countdown and emails the image. It does not silently activate the camera or take/send a photo merely because a link was opened.

## What you need
- A free GitHub account (to store the project)
- A hosting service that runs Node.js (for example, Render)
- A Resend account and API key for sending email

## Configure email
1. Create a Resend account and generate an API key.
2. In your hosting service, add these environment variables:
   - `RESEND_API_KEY` = your private Resend API key
   - `RECIPIENT_EMAIL` = `romakiladze251@gmail.com`
3. For Resend's test sender `onboarding@resend.dev`, the recipient generally needs to be an email address verified in your Resend account. To send to other recipients, verify a domain in Resend and change the `from` address in `server.js` to an address on that verified domain.

Never put your Resend API key in `public/index.html` or share it publicly.

## Deploy (general steps)
1. Upload this project to a private or public GitHub repository.
2. Create a new Node web service on your hosting provider and connect the repository.
3. Set the build command to `npm install` and start command to `npm start`.
4. Add the two environment variables above.
5. Deploy. Open the HTTPS URL supplied by the host and test it yourself first.

Camera access requires HTTPS (or localhost during local testing). The server does not save selfies to disk; it forwards the image as an email attachment. Email delivery depends on your email provider's configuration and may fail.

## Privacy and safety
Use this only with people who understand what will happen and freely agree. Do not disguise the camera request or the email destination. The visitor can decline camera permission or close the page. Keep the destination email visible and update the notice if the recipient changes.
