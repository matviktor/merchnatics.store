# MERCH

A static storefront prototype for a fashion-culture marketplace: archive pieces, new retail, and a desk that helps brands create merch. Open `index.html` in a browser, or serve this folder with any static host. There is no build step and nothing to install.

The wordmark is one string, `wordmark` in [`js/config.js`](js/config.js). The sample catalog is [`data/products.js`](data/products.js).

Listings are fictional parody brands in the spirit of a game’s knockoff houses (a cola script, a motor-house shoe, a league jersey). The names and wordmarks are original jokes, not real companies and not another studio’s parody names. Product photos are plain studio shots with those wordmarks added locally. Nothing is for sale.

Headings use Antonio, stored in `fonts/` (SIL Open Font License, see `fonts/OFL.txt`). Body text is Times New Roman. The parody wordmarks are already printed into the JPEGs in `images/`. Nothing is loaded from another site.

## GitHub Pages

1. On GitHub, create a new repository.
2. Upload this folder’s files so `index.html` sits at the repository root, not inside another folder.
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then the branch you uploaded and the folder **/ (root)**, and save.
5. Open the Pages URL GitHub shows when deployment finishes: `https://<user>.github.io/<repository>/`.

There is no build step. Links, scripts, styles, fonts, and images are relative, so the site works from that project subpath. `.nojekyll` is included so Pages serves the folder as plain files.

## Local preview

Open `index.html` directly, or from this folder run:

```bash
python3 -m http.server
```

Then visit the address it prints.

## Pages

- Home, shop (category, price, condition grade, verified), product detail
- Sell to us, Originals & collabs, B2B
- Cart and a mock checkout

Forms check input in the browser and then show a success state. They do not send data anywhere. Checkout does not charge a card.
