# Smart Sewing Solutions Website

Modern single-page Astro + Tailwind CSS site for `smartsewing.shop`.

## Local Development

Requires Node.js `>=22.12.0`. Netlify will read `.nvmrc`.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Netlify Deployment

Use the `website` folder as the Netlify project base.

- Base directory: `website`
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22.12.0` from `.nvmrc`

The inquiry form is configured with Netlify Forms:

- Form name: `inquiry`
- Success path: `/thank-you/`
- Submissions appear in the Netlify Forms dashboard after deployment.

## Porkbun Domain Setup

After the Netlify site is deployed, add these production domains in Netlify:

- `smartsewing.shop`
- `www.smartsewing.shop`

Then update DNS at Porkbun using the exact values shown in Netlify's pending DNS verification screen. For a typical external DNS setup:

- `www` uses a CNAME pointing to your Netlify subdomain, for example `your-site-name.netlify.app`.
- The apex/root domain `@` should use the ALIAS/ANAME/flattened CNAME value Netlify provides, or the fallback A record that Netlify provides.

Official Netlify external DNS reference: https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/
