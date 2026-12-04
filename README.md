# Hatfield Live Data Public UI

A public-facing project for bringing Hatfield Marine Science Center's live data into one welcoming place. The goal is to help visitors explore the streams, learn what the readings mean, and wonder how they might be connected.

The experience is being designed for curious visitors ages 8 and up. It should use plain language and be accessible.

_Screenshot will go here._

<!-- Add a screenshot or concept image at `docs/images/project-preview.png`, then uncomment this line. -->
<!-- ![Preview of the Hatfield Live Data Public UI](docs/images/project-preview.png) -->

[View Interactive Figma Prototype](https://www.figma.com/proto/zbNyZ4uyKfRHmYtXFDH9lE/Hatfield-UI?node-id=55-1048&viewport=156%2C257%2C0.29&t=SJcbC7po2oLYuwfL-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=55%3A1048&page-id=0%3A1)

## Data streams

- Weather station
- Yaquina water quality
- Pumped seawater
- Underwater dock webcam

## Run locally

You will need [Node.js 22](https://nodejs.org/) and npm (the GitHub Actions build uses Node 22).

```bash
npm ci
npm run dev
```

Vite will print a local address to open in your browser.

To build and preview the production version locally:

```bash
npm run build
npm run preview
```

Production builds need the public weather Worker URL. Set `VITE_WEATHER_URL` in an ignored `.env.local` file before building locally. In GitHub, configure it as a repository Actions variable; see the CI/CD section in [CONTRIBUTING.md](CONTRIBUTING.md). This URL is included in the public site bundle, so it must not contain credentials or other secrets.

## Useful commands

```bash
npm run lint        # Check code style and accessibility rules
npm run typecheck   # Check TypeScript types
npm run build       # Create a production build
npm run preview     # Preview the production build locally
```

## Team

- Levi Cook: [cooklev@oregonstate.edu](mailto:cooklev@oregonstate.edu)
- Alexander Jiang: [jiangal@oregonstate.edu](mailto:jiangal@oregonstate.edu)
- Logan Jordan: [jordanlo@oregonstate.edu](mailto:jordanlo@oregonstate.edu)
- John Paul Igloria: [igloriaj@oregonstate.edu](mailto:igloriaj@oregonstate.edu)

## Contributing

Contributions are welcome. Please see [CONTRIBUTING.md](CONTRIBUTING.md) for setup and contribution guidelines.

## License

TBD
