# SummitBridge Contracting Website Starter

A premium professional contracting website starter built with HTML, CSS, and JavaScript.

## Files

- `index.html` — homepage layout with hero, services, portfolio, testimonials, and contact sections
- `styles.css` — premium dark theme styling with responsive layout
- `script.js` — form interaction and submission UI behavior

## Preview

Open `index.html` in your browser to see the finished design.

## Next steps

- Replace placeholder text and contact details with your company branding
- Add real project photos or a logo
- Connect the contact form to your email service or CRM

## Docker support

Build the Docker image from the project root:

```bash
docker build -t contracting-website .
```

Run the container locally:

```bash
docker run --rm -p 8080:80 contracting-website
```

Then open `http://localhost:8080` in your browser.
