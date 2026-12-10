# S.R.T. Company Website

React + Vite + Tailwind v4 website (static catalog, prerendered pages). Backend nahi hai.

```
cd client
npm install
npm run dev        # development
npm run build      # sitemap + client build + SSR build + prerender (dist/)
npm run preview    # build ko local check karne ke liye
```

- Products / categories: `client/src/data/catalog.js`
- Company, team, clients, credentials: `client/src/data/content.js`
- `sitemap.xml` aur `robots.txt` `npm run build` (prebuild) par apne-aap bante hain.
