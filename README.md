# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Credit for other vendor shops

1. Al-Khairat Restaurant from 2414181
2. Hanafi's Kitchen from 2411193

## Live URL

https://campuseats-2415531.web.app

## Offline behaviour

| Request                      | Handled by       | Strategy     | Why                                                                                 |
| ---------------------------- | ---------------- | ------------ | ----------------------------------------------------------------------------------- |
| App shell (HTML, JS, CSS)    | Precache         | Precache     | Opens instantly, offline                                                            |
| Page URLs (/, /vendor/:id)   | navigateFallback | index.html   | SPA routes load from cached index.html so React Router can render offline           |
| /\_\_/auth/ (Google sign-in) | Denylist         | Network only | 0Auth/sign-in redirects need live auth servers and must not fall back to index html |
| Menu photos (links)          | menu-images      | CacheFirst   | Keeps previously viewed food photos available offline with minimal bandwidth        |
| Firestore and Auth           | Not the worker   | (Week 11)    | Real-time queries and tokens use Firebase's own SDK/persistence rather than sw.js   |

## Offline checklist

- [/] Visit home and one vendor online, go offline, reload: menus show
- [/] Place an order offline: the cart empties and "Waiting to send" shows
- [/] Reconnect: the label disappears and the order is in the Firestore console
- [/] Offline, Log in and Register are disabled with a message
- [/] Vendor adds a menu item offline: it syncs when back online
