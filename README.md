# Astro developer portfolio with a contact form

A one-page portfolio for developers, built with Astro: hero, selected work, experience and a working contact form. The site is fully static, with no adapter, server or API route. Messages are delivered by [Formpit](https://formpit.com), a form backend with a reply inbox: you get each message by email and can reply from the dashboard.

**Live demo:** [formpit-astro-portfolio.vercel.app](https://formpit-astro-portfolio.vercel.app)

![Screenshot of the template](./screenshot.png)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjeyk333%2Fformpit-astro-portfolio&env=PUBLIC_FORMPIT_FORM_ID&envDescription=Your%20Formpit%20form%20id%2C%20the%20last%20part%20of%20your%20endpoint%20URL&envLink=https%3A%2F%2Fformpit.com)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/jeyk333/formpit-astro-portfolio)

## Setup (2 minutes)

1. Create a free form at [formpit.com](https://formpit.com). The free plan covers 500 submissions a month on unlimited forms, no card needed.
2. Copy your form id: the last part of your endpoint, `https://formpit.com/f/<form id>`.
3. Copy `.env.example` to `.env` and set `PUBLIC_FORMPIT_FORM_ID`. On Vercel, Netlify or Cloudflare Pages, add it as an environment variable instead (the Vercel button asks for it).
4. Edit `src/site.config.ts` with your name, links, projects and experience.
5. Run it:

```bash
npm install
npm run dev
```

## What's included

- One config file (`src/site.config.ts`) for all the text, so you can make it yours without touching components
- Light and dark mode: follows the visitor's system setting, with a toggle in the header that remembers their choice
- Responsive layout, keyboard focus styles, a skip link and reduced-motion support
- Self-hosted Geist font, no external requests
- A contact form with name, email, a "what's this about" dropdown and message
- Sends with `fetch` and shows a thank-you state, no page reload
- Still works without JavaScript: the form has a real `action`, so it posts normally and Formpit shows a thank-you page
- A hidden honeypot field (`_gotcha`) that catches simple bots, and a `_subject` field that sets the email subject

## Customize the form

- **Add a field:** add any input with a `name` in `src/components/ContactForm.astro`, for example `<input name="company" />`. It shows up in your submissions automatically.
- **Change the dropdown:** edit `reasons` in `src/site.config.ts`.
- **Replies:** the `email` field is used as the reply-to address, so you can answer from your Formpit inbox.
- **Use just the form:** copy `src/components/ContactForm.astro` into your own Astro site.

## More guides

- [Formpit docs](https://formpit.com/docs)
- [Astro integration guide](https://formpit.com/integrations/astro)
- [Contact form for a portfolio site](https://formpit.com/blog/portfolio-contact-form)

## License

MIT
