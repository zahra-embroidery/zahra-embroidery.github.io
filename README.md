# Zahra Embroidery website

Static website: no build step, no server. English, Urdu and Gujarati.

## Put it online with GitHub Pages

1. Create a new **public** repository on GitHub, for example `zahra-embroidery`.
2. Upload everything **inside** this folder (`index.html`, `css`, `js`, `img`, `fonts`), not the folder itself.
3. Open **Settings > Pages**. Under **Branch** choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the site opens at `https://YOUR-USERNAME.github.io/zahra-embroidery/`.

For a photo preview when the link is shared, change `img/og.jpg` in `index.html` to the full address, for example
`https://YOUR-USERNAME.github.io/zahra-embroidery/img/og.jpg`.

## Change something

Everything is in `js/catalog.js`:

| What | Where |
|---|---|
| WhatsApp number, phone, email, video link | `SHOP` |
| Rates | `RATES` |
| Numbered parchams | `PARCHAMS` |
| Other photos | `GALLERY` |
| All words in three languages | `TEXT` |

The site opens in Gujarati. To change that, edit `let lang = "gu"` at the top of `js/app.js`.

To add a parcham, put the photo in `img/` as `.webp`, copy one line in `PARCHAMS` and change the number, photo name, size and names.

Six parchams (01, 02, 03, 05, 07, 08) wave live. To show a photo instead, replace `wave: "..."` with `img: "photo-name", w: width, h: height` in `PARCHAMS`. Speed: `SLOW` in `js/parcham.js`.
