# Connect carsrentalsreservations.com to GitHub Pages

Use the actual domain that you already own: carsrentalsreservations.com.

## 1) DNS records to configure

At your domain registrar, create or update the records for the root domain and the www subdomain.

Recommended setup:

- A record for the apex domain: carsrentalsreservations.com
  - 185.199.108.153
  - 185.199.109.153
  - 185.199.110.153
  - 185.199.111.153
- CNAME record for the www subdomain:
  - www → <your-github-username>.github.io

If GitHub Pages is configured for the apex domain, the root domain is usually sufficient for the custom domain. If you want both carsrentalsreservations.com and www.carsrentalsreservations.com to work, configure both.

## 2) GitHub Pages configuration

1. Open your GitHub repository.
2. Go to Settings → Pages.
3. Set Source to GitHub Actions or the branch you want to deploy from.
4. In the Custom domain field, enter: carsrentalsreservations.com
5. Save the changes.
6. Check the Enforce HTTPS option after DNS propagation completes.

## 3) Repository configuration

This repo already includes the `CNAME` file in the root directory. It should contain:

carsrentalsreservations.com

## 4) HTTPS and verification

After the DNS records propagate, GitHub will issue an HTTPS certificate automatically.

To verify:

- Visit https://carsrentalsreservations.com
- Confirm the site loads
- Confirm the browser shows the HTTPS lock icon

## 5) DNS propagation

DNS updates can take several minutes to a few hours. During propagation, the root domain and the GitHub Pages endpoint may behave differently until the records are recognized globally.

## 6) Troubleshooting

If the site does not load:

- Confirm the CNAME file content is correct
- Confirm the custom domain field in GitHub Pages is set to carsrentalsreservations.com
- Check the A and CNAME records at the registrar
- Wait for DNS propagation
- Remove old conflicting records that may point to another host
- Check for cached DNS results in your local network

## 7) Final site security

Ensure the final production site is served over HTTPS only. GitHub Pages automatically provisions HTTPS for custom domains once the domain is live and verified.

## 8) Email used for support

This website uses the support email:

support@carsrentalsreservations.com