# What was added (from the three Tanvox docs)

Navbar (Website Development Document): Home, About, Industries, Products, Services, Careers,
Collaborations, Contact, with Start Project on the right. Active state, sticky, hamburger below 1024px,
Start Project as a full-width button in the mobile menu, skip link, focus rings.

New routes: /industries (+6 detail pages), /products (+4), /services/:slug (6), /careers,
/collaborations, /contact, /get-a-quote (Start Project, 4 steps), 404.
Redirects: /partners, /collaboration, /portfolio, /solutions, /get-quote, /start-project.

Homepage: How We Work renamed Process; Products showcase and Collaborations strip added.
Industries is not on the homepage.

Forms need a backend: set VITE_FORM_ENDPOINT (see .env.example). Until then submits are simulated.
Search for "TODO(content owner)" to find facts only you can confirm.
