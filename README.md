# Portfolio website

My personal site, with projects, client websites, experience and a contact form. Built with React.

![Home page with an introduction and a portrait](docs/desktop.png)

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Use `npm test` to run the tests, `npm run lint` to check the code and `npm run build` to build the site.

## Decisions

- **All text is in `src/content.js`.** Adding a project or job means adding one entry, with no component changes. A test checks that every picture exists.
- **The contact form explains problems.** It moves to the first missing field, and offers the email address if sending fails. Messages go through [EmailJS](https://www.emailjs.com), which loads only when someone sends one.
