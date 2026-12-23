# Ruain Digital Care website

Plain HTML, CSS and JavaScript. There is nothing to install and nothing to build.

**To see it:** open the `site` folder and double-click `index.html`.
**To edit it:** open this whole folder in VS Code, change a file, save, and refresh the browser.

## Where to change things

| I want to change... | Open this file | Look for |
| --- | --- | --- |
| Phone, WhatsApp, email | `site/js/content.js` | `contact` (also the top of `index.html`, see below) |
| Prices, service names and texts | `site/js/content.js` | `services` |
| The rolling "I can ..." line | `site/js/content.js` | `iCan` inside each service |
| Ready-made plans | `site/js/content.js` | `starterPlans` |
| The full list of services | `site/js/content.js` | `fullList` |
| Check-up questions | `site/js/content.js` | `checkup` |
| The example shops in the demos | `site/js/content.js` | `shops` |
| The first sentence, your story, work history, "How it works", questions | `site/index.html` | The words themselves (Ctrl+F) |
| Colours | `site/css/base.css` | The list at the top |
| Pictures | `site/images` | Replace a file and keep its name |
| The presenter video | `site/video/presenter.mp4` | Replace it and keep the name. Its cover is `images/presenter-cover.jpg` |

## Examples

**Change a price.** In `content.js`, change `price: 1200` to `price: 1500`. The button, the plan and the sums all follow.

**Add a service.** Copy this into `services`, before the last `]`:

```js
{
  id: 'printers',
  iCan: 'fix your printer',
  name: 'Printer repair',
  heading: 'Printing again today',
  text: 'I fix the printer, or tell you honestly when it is time for a new one.',
  includes: ['Paper jams and drivers', 'Wireless setup', 'Cheaper ink advice'],
  price: 80,
  monthly: false,
},
```

It has no `demo`, so it shows the shop's picture instead.

**Remove a service.** Delete its block from `services`. Then remove its `id` from `starterPlans` and `checkup` too.

**Change your phone or email.** Change `contact` in `content.js`. Then use Ctrl+F in `index.html` to change the old number and email there as well. Google and people without JavaScript read those.

## Take care

- Keep the quotes, commas and brackets. One missing comma in `content.js` stops the page.
- If the page looks broken, press F12 and open **Console**. It names the file and line.
- Keep a copy before big changes, or use Git: `git init`, `git add .`, `git commit -m "First version"`.

## Folders

```
site/                     everything visitors see. This is the folder you upload
  index.html              the page: headings, story, work history, questions
  404.html                shown for a wrong address
  css/
    base.css              colours, fonts, buttons, layout
    hero.css              top of the page
    explain.css           presenter video
    services.css          rolling line and service buttons
    mini-pictures.css     movement of the small pictures on the buttons
    demos.css             the ten demos
    sections.css          how it works, check-up, plans, full list, about, questions
    contact.css           contact, plan bar, WhatsApp button, footer
  js/
    content.js            <-- start here: prices, services, contact details
    helpers.js            small tools used everywhere
    state.js              what the visitor has chosen
    mini-pictures.js      drawings on the service buttons
    demos/                one file for each demo
    plan.js               the plan bar, ready-made plans, payback sums
    checkup.js            the one-minute check-up
    full-list.js          the full list and its search
    contact.js            the message, WhatsApp, text and email links
    presenter.js          the video and its script
    services.js           the rolling line, and opening a service
    hero.js               the shop name, pictures and opening animation
    main.js               runs last and starts everything
  images/  fonts/  video/
```

The scripts load in the order at the bottom of `index.html`. Keep `content.js` first and `main.js` last.

## Put it online

Upload the `site` folder, not this whole folder.

- **Cloudflare Pages, in the browser:** Workers & Pages, Create application, Get started, Drag and drop your files. For a later change, open the project, choose Create a new deployment and drag in `site` again.
- **From a terminal** (needs Node.js and a Cloudflare login): `npm run deploy`

When you have your own address, change `/images/share.jpg` in `index.html` to the full address, such as `https://your-address.com/images/share.jpg`. Link previews need it.
