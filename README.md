# Nairobi Chapel Embakasi website

React, TypeScript, Vite and Tailwind CSS.

```
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # output in dist/
```

## Changing the content

All wording and facts live in `src/content`. No component needs to change.

- `site.ts`: service time, address, phone, email, M-Pesa details, links, menus. The address and phone are repeated in `index.html` for search engines.
- `sermons.ts`: the podcast feed address, plus a few recent sermons shown while it loads. New podcast episodes appear on the site by themselves.
- `events.ts`: dated events move to "Past events" on their own.
- `announcements.ts`: set `expires` and the notice moves to "Earlier" after that day.
- `ministries.ts`, `leaders.ts`, `about.ts`: what the names say.
- `photos.ts`: files are in `public/photos`, three widths each (480, 960, 1600).
- `placeholders.ts`: everything still waiting for real content.

`src/components/reactbits` holds the photo pile from React Bits, with its licence. The licence allows use in a website, but not reselling the component.

Colours, fonts and type sizes are tokens in `src/index.css`.

The host must serve `index.html` for every path, so links such as `/sermons` open directly.
