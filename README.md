# Salaro website

The Salaro marketing site is built with Next.js 14 and the App Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build`.

## Contact enquiries

The homepage and `/contact` use the same form. Submissions are sent through Resend to **hello@salaro.com**. The notification
includes the sender’s name, email, optional phone number, optional current
website and message. A confirmation email is also attempted for the sender.
The visitor is told to expect a reply within one working day.

Set `RESEND_API_KEY` in the deployment environment for the contact endpoint to
send email. The sending domain must be configured and verified with Resend.
Without that key, the endpoint responds with an explicit service-unavailable
error instead of reporting a successful submission.

## Routes

- `/` — Homepage
- `/practice` — Services overview
- `/migrate` — Website migration
- `/build` — Website and product development
- `/advise` — Digital advice
- `/work` — Case studies
- `/archive` — Archive notice; project details are withheld pending approval
- `/studio` — About Salaro
- `/contact` — Contact form
- `/privacy`, `/cookies`, `/terms` — Legal pages
- `/writing` — Hidden until articles are ready
