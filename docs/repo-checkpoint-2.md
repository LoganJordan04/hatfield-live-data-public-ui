# Repo Checkpoint 2

Project 23: Hatfield Live Data Public UI

Levi Cook <cooklev@oregonstate.edu>, Alexander Jiang <jiangal@oregonstate.edu>, Logan Jordan <jordanlo@oregonstate.edu>, John Paul Igloria <igloriaj@oregonstate.edu>

# Repository URL

https://github.com/LoganJordan04/hatfield-live-data-public-ui

# Commit to grade

[https://github.com/LoganJordan04/hatfield-live-data-public-ui/commit/e78489c78110d63d41b39949da45c49581f96291](https://github.com/LoganJordan04/hatfield-live-data-public-ui/commit/a030680e7dd66b56500f4734775284d3e37fcb21)

Hash: a030680e7dd66b56500f4734775284d3e37fcb21

# Milestones

## Walking Skeleton Deployed

Our prototype is currently deployed to GitHub Pages at [https://loganjordan04.github.io/hatfield-live-data-public-ui/](https://loganjordan04.github.io/hatfield-live-data-public-ui/)

## Definition of Shipped

### 1. What Shipped Means Here

For this project, shipped means a publicly accessible website that’s hosted on an OSU Hatfield Marine Science Center (HMSC) server, the same as where the HMSC website is hosted: https://hmsc.oregonstate.edu/. The website will contain a map of the HMSC, that is able to display data from the four required data streams through inclusive UI and OSU branding. There will also be learning outcomes implemented to help users of the website learn something from the data. The website will also be displayed at one of the exhibits at the HMSC on a monitor, where visitors at the HMSC can interact and explore the website exhibit. We aim to reach the top level of the outcome ladder, where people outside of the team depend on the website, since it will be displayed at an exhibit to hopefully draw visitor attention at the HMSC.

### 2. Success Metrics

| Metric | Target | How measured / instrumented | Instrumentation live by |
| --- | --- | --- | --- |
| Users interacting with the exhibit/website when it is on display	 | Out of 10 people/users in the Hatfield Marine Science Center Visitors Center, 7 will stop to see our web app/exhibit.	 | This will be measured quantitatively by us observing people in the Visitors Center and if they choose to use our web app unprompted.	 | This will be done by week 8 of Winter term and we will observe visitors in the center for 1 hour. |
| Users are able to correctly answer all questions in the learning modules	 | Out of 10 users, 9 of them are able to correctly answer each question in the learning modules	 | This will be measured by having users of different age ranges at Hatfield Marine Science Center who are specifically visitors and not experts view the learning modules and then attempt to answer the questions.	 | This will be done by week 8 of Winter term and we will ask at least 30 different users to try and answer the questions, making sure to include users of different ages.	 |

### 3. Prerequisites and Lead Times

| Prerequisite | Estimated lead time | Owner | Start by | Status |
| --- | --- | --- | --- | --- |
| Get access to the pumped seawater data source. | Several weeks. This depends on the source owner’s response and access process. | Logan Jordan | Winter term | Requested through Marnie. Access remains an open risk. |
| Confirm learning content with project partner Marnie Zirbel. | Allow several weeks after partner availability to review and respond to feedback. | Levi Cook | Fall term | Pending. Marnie is working on the learning content and outcomes. |
| Confirm HMSC/OSU IT approval and hosting access. | Several weeks or longer if hosting or review requires a queue. | Alexander Jiang | Winter term | Hosting location is undecided. Current temporary deployment is GitHub Pages. |
| Arrange visitor observations and learning module testing at the Visitor Center. | Allow several weeks to coordinate timing, staff approval, and participant access. | John Paul Igloria | Spring term | Not started. The proposed metrics require observing and recruiting visitors. |

### 4. User Access Plan

Users will be people curious to learn about the HMSC, both in-person at the visitor center exhibit and online users of the website. Our plan to reach the users is to hold live user testing sessions in-person at the visitor center. We will directly observe and survey people who interact with the site at the live exhibit to get feedback from their perspectives. This will be coordinated with our project partner, who will also serve as an evaluator of the product. Her perspective as a domain expert with in-depth knowledge of the science and data behind the site will allow her to evaluate the accuracy and quality of our execution.


# Requirements

## Problem statement

The Hatfield Marine Science Center hosts four live data streams on various servers and websites: (Weather Station, Yaquina Water Quality, Pumped Seawater SCADA, OSU underwater dock webcam). Part of Hatfield's mission is to make marine science accessible and relevant to the general public. Currently, the four data streams are scattered about, making it hard and inconvenient to see the data that each server/website hosts. Visitors to the HMSC also don't typically see this data, so it would be nice to consolidate the data in one place as part of an exhibit. Creating a user friendly website that displays all four data streams in one place will make it easier for people to access/see all of that data, and it will encourage visitors to explore and think about how the data streams might be related.

## Functional requirements

- FR-1 (Must: it is part of the UI that our displayed data streams will be accessed and built from): A user sees a graphic map of the Hatfield Marine Science Center when they first access the website. Acceptance: The map is visible on the website.

- FR-2 (Should: it makes it easier to navigate the map): A user can navigate the map using buttons and their cursor. Acceptance: The user can zoom in, zoom out, reset the view, and drag around on the map to look around and see points of interest. 

- FR-3 (Must: it is one of the required data streams to display): A user can see relevant data from the Weather Station at the HMSC. Acceptance: A user can click a button on the map to see the Weather Station data, as well as daily averages, weekly averages, monthly averages, and a weather chart. 

- FR-4 (Must: it is one of the required data streams to display): A user can see the live Youtube video from the Underwater Dock Webcam at the HMSC. Acceptance: A user can click a button on the map to see the Underwater Dock Webcam, with its feed shown through a live Youtube video, as well as see some information about the camera.

- FR-5 (Must: it is one of the required data streams to display): A user can see the relevant data from the Yaquina Water Quality instrument at the HMSC. Acceptance: A user can click a button on the map to see the Yaquina Water Quality data displayed on a graph, including depth and salinity measurements.

- FR-6 (Must: it is important to use OSU branding properly): A user can see proper use and integration of OSU branding throughout the website. Acceptance: A user can see the OSU branded site header, an info card containing links, partner logos, and copyright, and appropriate use of OSU theming and colors throughout the website. 

## Non-functional requirements

- NFR-1 (Should: it is frustrating to use a slow website): The website and its elements loads in under 2 seconds on any Wi-Fi network.

- NFR-2 (Must: it is the primary way to interact with websites): The website and its features are all able to be interacted with through touchpad/mouse clicks.

- NFR-3 (Should: access to data streams should be fast to retain engagement): Clicking any data stream button loads all of the relevant information and data within 2 seconds on any Wi-Fi network.

## Constraints

- C-1: The map of the Hatfield Marine Science Center comes from our project partner, Marnie Zirbel.

- C-2: The current data streams on the website were specified by Marnie.

- C-3: Access to the data streams' data was specified by Marnie, since the HMSC has dock instruments that collect the data that she manages.

- C-4: Most of the OSU branding was provided by Marnie, and the OSU branding UI guidelines are from https://communications.oregonstate.edu/brand-guide/visual-identity.

- C-5: We do not have control over the uptime or sources of the data streams, so if their source goes down, live data will be unavailable for the time being.

## Success metrics

- SM-1: All data streams showcased on website: 4 data streams (data gathered from websites, text files, and/or API).

- SM-2: Users that use the website meet the learning outcomes: All learning outcomes met for the respective modules/data streams, meaning users got at least 75% of the questions right on the learning page for their chosen data stream (learning outcomes come from Marnie Zirbel's Box files).

- SM-3: Users that use the website in general: Users are engaged and easily able to see the data from the 4 data streams, and users spend at least 8 minutes exploring the website (Conduct surveys with general public and visitors at the HMSC to gather responses and reactions to the website).

## Non-goals

- NG-1: The tech stack we are using.

- NG-2: Creating a mobile app in addition to a website.

- NG-3: Showcasing other aspects and exhibits of the HMSC besides the data streams.

- NG-4: Using drone footage to display a photorealistic map of the HMSC as a toggleable option between the current cartoon map graphic.

## Open questions

- OQ-1: How do we access the Pumped Seawater SCADA data stream, through a website or API? Owner: Logan Jordan, we've already asked our project partner about it and are hoping to get access to it by the start of winter term.

- OQ-2: How do we deploy our website on the same OSU/HMSC server as the HMSC website: https://hmsc.oregonstate.edu/? We will need to confirm OSU/HMSC IT approval and discuss hosting access. Owner: Alexander Jiang, coordinate between Marnie and OSU IT about this starting in winter term.

- # Design Doc: Hatfield Live Data Public UI

## Overview

An education and exploration-focused web app for the Hatfield Marine Science Center, showcasing a variety of data streams collected at the center as well as additional educational information about the HMSC and Yaquina estuary. UI is built in React, consisting of an interactive map containing modules for different data streams, each collected from their respective APIs or alternative sources. The app is targeted toward people ages 8 and up, with the goal of informing people about the HMSC and Yaquina Estuary, and allowing them to explore the relationships between different pieces of data, e.g. water depth and salinity.

## Architecture

- Web App (React, Tailwind): The main landing page featuring the map, and individual modules containing data streams and other information.
- Routing (React-Router-Dom): Navigation to landing page and modules.
  ![System overview diagram](./diagrams/HatField_UI_diagram_rendered.png)

## Interfaces

### Home Page

The landing page of the site is built around an interactive SVG map of the HMSC campus. The map can be explored with zoom and click-and-drag movement functionality. Different buildings around the campus are assigned to different vector groups, and the map contains icons for each module which are anchored to a building on the map.

### Modules

The content of the site is divided into modules, each focused on a different live data stream or area of interest at the HMSC, and each with a learning outcome based around its content. Users will interact with modules by viewing the data or information presented on the 'data page' and evaluating the learning outcomes by responding to questions on the 'learning page' of the module.

### Routing: 

React Router uses BrowserRouter to route between each module from the home, e.g. /seawater or /weather. The home page features an interactive map of the HMSC, and links to each module will be placed as buttons whose location on the map corresponds to their real-life location at Hatfield. Clicking these links will allow users to navigate to the corresponding module's data page. From the data page, users can also navigate to the module's learning page and vice versa.

### Data Visualizations: 

Data received from each module's live data source will be translated and visualized according to the format and learning outcomes of that module, rather than being presented as raw data. Weather data is formatted into a text-based display of current or average readings over the last day/week/month, as well as a time series line chart which can be configured to show a variety of parameters over each time frame. The water quality data will also be visualized as a time series displaying the recorded water depth and salinity over a 24hr period.

## Data Model

Different data streams are accessed through different methods, and in different formats.

- CORIOLIX API: [Dock-mounted sensor](https://hmsc-cms.dri.oregonstate.edu/sensor/info/ysiexo102132/) which records seawater parameters at 15-minute intervals. Data is retrieved through the [CORIOLIX API](https://hmsc-cms.dri.oregonstate.edu/api/decimateData/?model=SensorMixLg3&last_item=1&format=json) as a list of entries whose corresponding parameters are listed [here](https://hmsc-cms.dri.oregonstate.edu/parameter/list/short_name/sensor_id/). json data containing sensor readings over a 24hr time period.
  - Raw API response is parsed for the depth and salinity values, which are formatted into a line chart using Recharts displaying the two parameters change over the time period.
- Pumped Water SCADA: retrieval method and format TBD
- Underwater/Bay Webcams: Embedded live YouTube video stream.
  - This data will undergo no transformation, as the live video stream can be directly embedded and viewed in its existing format.
- Weather Station Data: We do not have access to the data on the CEOAS servers, but the data is available via a text file (retrieved at https://ahi.ceoas.oregonstate.edu/archive/current/HMSC_current.dat) which updates at regular intervals, we will access the data by retrieving and parsing that file at 15-minute intervals via a proxy server.
  - Weather data can be viewed as the current reading as well as daily/weekly/monthly averages, and each time range can be visualized as a line chart using Recharts.
In case of a live data source being broken, down for maintenance, or otherwise inaccessible, the status will be reported within the module, and sample data may be stored used as a placeholder to preserve the learning outcomes (e.g. previous weather data or water quality measurements).

## Deployment Shape

- The hosting location is currently undecided, and options are being researched by the development team and project partner.
- Deployment of the site will initially be done via GitHub Pages, and we will work with IT to determine the necessary steps and location for permanent deployment with a subdomain of the HMSC site.

## Open Questions

- How will SCADA and weather station data be accessed?

## Deferred Decisions

- Where will the site be hosted (CEOAS, HMSC Library, OSU CS Servers, etc)

# Risks

Objective: Create a user friendly web-based UI that showcases all four data streams (Weather Station, Yaquina Water Quality, Pumped Seawater SCADA, OSU underwater dock webcam), with inclusive design that encourages visitors to explore, and invites curiosity about how data streams might be related. Rank: likelihood/impact (H/M/L) and why.

R-1 business, H/H (dealing with this now; it will delay the completion of the project). We currently don't have any website or API access to the Pumped Seawater SCADA data stream from a local facilities server; if we continue to not have access, we will be missing a data stream and hence delaying the project's completion. Asked: Our project partner Marnie Zirbel on 10/30/2026. Asked again on 11/25/2026, where the status remained a WIP. Owner: Logan Jordan. Accept: Marnie Zirbel has reached out to the team behind the data stream, so for now we just wait for updates. If the trigger fires, then our team will continue to wait for updates in winter term, where we hope to get access near the start of the term. Trigger: We still don't have access to the data stream's website/API by the end of fall term.

R-2 technical, M/M (not all of us are familiar with the tech stack we're going with; it could slow our progress and code output). The team is not all super experienced and versed with the tech stack (React, Vite, etc.), and we do not have a marine science background, making the project a learning curve and new experience for all of us; if we spend too long doing research and experimenting then the project's completion could get delayed. Owner: Alexander Jiang. Mitigate: We will spend most of fall term doing research for the project and learning the tech stack, so by winter term we will be ready to dedicate our time on coding the website fully. Trigger: The team is still spending a majority of the time doing research and learning the tech stack in winter term, rather than coding features that contribute towards the project.

R-3 team, M/L (all of us are busy college students; there is a lot of time to complete the project). The team consists of busy college students, and we may not all be able to dedicate 9 hours of work per week due to other commitments and studying for other classes; if we are all constantly busy doing other things the project could get delayed or we may have to rush things. Owner: JP Igloria. Mitigate: We will try to dedicate time during the week to work on the project, we have a lot of time to complete it so even during slow weeks, we shouldn't fall too far behind. Trigger: The team is not making as much progress as the canvas assignments suggest or require.

R-4 business, L/L (Marnie gave us OSU branded pngs/images, and she already gave the greenlight to use OSU branding on our website; it could delay the completion of the project a bit but it should be quick to rectify any problems). There is a possibility that our team could get in trouble for misuse of OSU branding on our website, now that it is deployed through GitHub pages and publicly accessible; if we get in trouble for it then that means the completion of our project could get delayed a bit while we communicate with whoever contacted us about it and Marnie, to try and rectify the issue. Owner: Logan Jordan. Mitigate: We will try to follow the OSU branding guidelines in https://communications.oregonstate.edu/brand-guide/visual-identity to decrease the chances of our team getting in trouble for misuse of OSU branding. Trigger: Someone from OSU or a representative contacts us about some sort of misuse of OSU branding that we will have to fix/edit. 

## Closed

R-5 We currently are deciding whether to web scrape the data (harder) from the Weather Station data stream or if to use the API (easier) if there is one; until we know if there is a public API we can use, work on this data stream may have to wait: Closed since we got a confirmation from Craig that there is no API that we can use. He gave us a link to download and parse a text file instead, which is our current method of accessing the Weather Station data.

R-6 Our project partner is currently on medical leave, so we have not been able to get feedback on the Figma mockups we've made as well as our progress so far on the website; if our project partner does not like the UI then we may have to revert hours of work: Closed since we had a Teams meeting with Marnie recently after she came back from medical leave, and she generally gave positive feedback and liked our Figma mockups and website progress so far. We can continue developing the website and the UI in the original direction we intended. 

# README

## Hatfield Live Data Public UI

A public-facing project for bringing Hatfield Marine Science Center's live data into one welcoming place. The goal is to help visitors explore the streams, learn what the readings mean, and wonder how they might be connected.

The experience is being designed for curious visitors ages 8 and up. It should use plain language and be accessible.

![Preview of the Hatfield Live Data Public UI](public/images/project-preview.webp)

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

# Contributing Guide

How to set up, code, test, review, and release so contributions meet our Definition of Done.

This project is the Hatfield Live Data Public UI, a web app that shows four live data streams from the Hatfield Marine Science Center (weather station, Yaquina water quality, pumped seawater, and the underwater dock webcam). The UI must be friendly to people age 8 and up, and the code must be modular and easy to hand off.

## Code of Conduct

We follow the [Contributor Covenant 2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct/). Be respectful, assume good intent, and give feedback on the work, not the person.

Report conduct concerns to [Logan Jordan](mailto:jordanlo@oregonstate.edu).

## Getting Started

**Prerequisites**

- Git
- Node.js 22 (matches GitHub Actions)
- npm (ships with Node)

**Setup**

```bash
git clone https://github.com/LoganJordan04/hatfield-live-data-public-ui.git
cd hatfield-live-data-public-ui
npm run dev
```

The app runs at the local URL Vite prints in the terminal.

**Commands**

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Create a production build          |
| `npm run preview` | Serve the production build locally |

Weather data uses a public Worker URL in production. For a local production build, create an ignored `.env.local` file with `VITE_WEATHER_URL=https://your-public-worker-url` (replace the example with the deployed Worker URL). This value is included in the browser bundle, so it must be public and contain no credentials. The Vite development server proxies weather requests locally.

## Branching & Workflow

- **Model:** GitHub Flow. `main` is the default branch and is always releasable.
- **Pull request target:** `main` (the CI workflow runs for pull requests targeting `main`).
- **Branch names:** Use a short descriptive name, such as `feature/weather-card` or `docs/contributing-guide`.
- **Keep branches focused** and update them from `main` as needed.
- **Merge method and branch protection:** Follow the options enabled in the GitHub repository; these settings are not defined in the checked-in files.

## Issues & Planning

- Track work in GitHub Issues when an issue is useful. No issue form or issue template is currently checked in.
- Describe the problem or goal, relevant context, and how to tell the work is complete. Link the issue from the pull request when applicable.

## Commit Messages

Keep them short and clear.

- Write a summary in the imperative mood, under 72 characters.
- A prefix is optional. If you use one, pick from `feat`, `fix`, `docs`, `chore`.
- Add a body only when the reason for the change is not obvious from the diff.
- Reference issues in the PR description with `Closes #12` or `Refs #12`.

Examples:

```
Add wind speed card to weather panel
fix: handle empty response from water quality API
docs: add setup steps for .env
```

## Code Style, Linting & Formatting

- **Linter:** ESLint with `typescript-eslint`, the React Hooks plugin, and `eslint-plugin-jsx-a11y`. Config: `eslint.config.js`.
- **Formatter:** Prettier. Config: `.prettierrc`.
- **TypeScript:** `strict` mode on. Config: `tsconfig.json`.

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run lint`      | Check lint rules                                   |
| `npm run lint:fix`  | Fix what ESLint can fix                            |
| `npm run format`    | Format all files with Prettier                     |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

Run `npm run lint`, `npm run typecheck`, and `npm run build` before you open a pull request. The build is the check currently run by CI.

## Testing

There is no test runner or test script configured in `package.json` yet. Do not use `npm test` or `npm run test:coverage`; those commands are not defined. CI currently verifies the production build. When adding behavior, include appropriate tests with the change once a test framework is introduced, and document its command here.

## Definition of Done

A change is ready to merge when its pull request has been reviewed and the CI production build passes. The table separates current checks from checks that are not configured yet.

| Gate                                                 | Enforced by                                                      | Status                                 |
| ---------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------- |
| Production build succeeds                            | GitHub Actions CI workflow: `npm ci` followed by `npm run build` | Runs on pull requests targeting `main` |
| Change is reviewed and documentation is kept current | Pull request author and reviewer; repository review rules apply  | Review settings are managed in GitHub  |
| Tests and additional automated checks                | No test suite or corresponding CI jobs are currently configured  | Add and document when introduced       |

## Contribution Norm

**Floor:** Every contributor lands at least one piece of accepted work per sprint.

| Kind of work                      | Lives in                   | Accepted when                                    |
| --------------------------------- | -------------------------- | ------------------------------------------------ |
| Code and repository documentation | GitHub repository          | Pull request reviewed and merged                 |
| Work planning and defect reports  | GitHub Issues, when useful | Issue describes the goal and completion criteria |

## Pull Requests & Reviews

- Open a pull request against `main` and explain what changed and why. Link a related issue when one exists.
- Include screenshots for visual changes and note relevant manual checks.
- No pull request template is currently checked in. No approval count, response window, or merge method is specified in repository files; follow the repository's GitHub settings and team practice.
- Review the change for correctness, accessibility, and updated documentation. Resolve review feedback before merging.

## CI/CD

- **Platform:** GitHub Actions.
- **Workflow:** `.github/workflows/ci.yml` runs tests and builds on pull requests and pushes to `main`; successful pushes to `main` deploy to GitHub Pages.
- **Pages fallback:** The build copies `dist/index.html` to `dist/404.html` so BrowserRouter routes can load on GitHub Pages. Vite's base path and the router basename must match the Pages site path.
- **GitHub setup:** Set the repository's Pages source to **GitHub Actions** in Settings → Pages. Add a repository Actions variable named `VITE_WEATHER_URL` with the public HTTPS weather Worker URL in Settings → Secrets and variables → Actions → Variables. Push or merge to `main` to deploy; pull requests only run checks.
- **Weather Worker:** Deploy `worker/src/index.js` separately as a public HTTPS Worker. The URL is embedded in the public build and must not contain secrets. The Worker CORS allowlist must include the deployed Pages origin (`https://loganjordan04.github.io`) and return the weather data format expected by the app. The checked-in Worker source includes that origin.
- **Local equivalent:** `npm ci` and `npm run build`.
- **Viewing logs:** Open the Actions tab, pick the run, then pick the job.
- **Re-running jobs:** In the run, select Re-run jobs.
- **Before merge:** Check that the CI build passes and address review feedback. Any additional approval rules are configured in GitHub.

## Security & Secrets

- Never commit credentials, API keys, tokens, `.env` files, internal hostnames, IP addresses, or network details. See the confidentiality boundary in `AGENTS.md`.
- Treat SCADA/Facilities and Data Center VM sources as internal; access is read-only unless the stream owner explicitly approves otherwise.
- If a secret is exposed, notify the team promptly so it can be revoked or rotated. Do not repeat it in an issue or commit message.
- No dependency or secret scanning job is defined in the supplied CI workflow.

## Documentation Expectations

Update docs in the same PR as the change.

| Change                             | Update                                     |
| ---------------------------------- | ------------------------------------------ |
| Setup or commands                  | `README.md` and this guide, as applicable  |
| Architecture or interfaces         | `docs/design.md`                           |
| Technical decision with trade-offs | Add a document under `docs/rfcs/`          |
| Other affected guidance            | Update the relevant existing documentation |

Code comments explain why, not what. Add TSDoc to exported functions and components.

## Release Process

Successful pushes to `main` deploy the site to GitHub Pages after the workflow's tests and build pass. No separate versioning or rollback process is defined; follow the repository's GitHub settings and team practice if a deployment needs to be reverted.

## Support & Contact

- **Questions about contributing:** Open a GitHub issue with the question and relevant context.
- **Response time:** Allow time for a maintainer to review and follow up if needed.

# AGENTS.md

Project context and working instructions for coding agents. Keep this file useful across tools; per-tool instruction files should point here instead of duplicating it. See [CONTRIBUTING.md](CONTRIBUTING.md) for contributor workflow and [README.md](README.md) for the human quick start.

## Project

This is a public-facing web UI for Hatfield Marine Science Center (HMSC). It brings four live data streams together so visitors can explore the readings and wonder how they might be related:

- Weather station
- Yaquina water quality
- Pumped seawater
- Underwater dock webcam

The mission is to make marine science accessible and relevant to the public. The audience includes curious visitors age 8 and up; use plain language that is welcoming to children and respectful to adults.

## Goals

- Make the experience inviting and inclusive; accessibility is a requirement.
- Keep code modular and transferable so HMSC staff can maintain it, add a stream, or change a source without a rewrite.
- Explain measurements, units, and unfamiliar terms in plain language.
- Handle unavailable streams with a friendly offline state instead of a blank panel or raw error.

## Stack and layout

- React 19, React Router, TypeScript, Vite 8, and Tailwind CSS 4.
- Recharts provides data visualizations; Lucide React provides icons.
- Vitest, Testing Library, and jsdom provide component and route tests.
- `src/`: application source.
- `src/pages/`: top-level Weather, Water Quality, and Dock Webcam pages.
- `src/components/`: shared page shells and learning components.
- `src/map/`: interactive map and viewport/anchor behavior.
- `src/test/`: Vitest setup and tests.
- `public/`: static assets served by Vite.
- `docs/`: project design and decision records.
- `npm` is the package manager; use the committed `package-lock.json` with `npm ci` for a clean install.

## Setup and commands

Use Node.js, matching the repository's CI configuration.

```sh
npm ci
npm run dev
```

Available checks and development commands:

| Command                | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run lint`         | Run ESLint, including configured accessibility rules             |
| `npm run typecheck`    | Check TypeScript without emitting files                          |
| `npm run format:check` | Check formatting with Prettier                                   |
| `npm run test:run`     | Run the Vitest suite once                                        |
| `npm run build`        | Run TypeScript build checks and create the Vite production build |
| `npm run preview`      | Preview the production build locally                             |

CI runs `npm ci`, `npm run test:run`, and `npm run build` for pull requests targeting `main`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the current Definition of Done and pull request guidance.

For local weather data, the development Vite server proxies `/api/weather`. A production build requires the public `VITE_WEATHER_URL` variable to contain an HTTPS weather Worker URL. It is included in the browser bundle and must never contain credentials or secrets.

## Code and accessibility conventions

- Follow the existing TypeScript, React, and ESLint patterns; TypeScript strict mode is enabled.
- Keep labels and explanations understandable to a curious 8-year-old. Explain terms such as salinity and include units where useful.
- Meet WCAG 2.1 AA: support keyboard use, sufficient contrast, meaningful alt text or captions, and do not rely on color alone.
- Preserve graceful loading, empty, and offline states for data streams.
- Update relevant documentation when behavior, setup, or architecture changes.

## Confidentiality and security

- Never commit credentials, API keys, tokens, passwords, or `.env` files. Never place secrets in client-exposed `VITE_` variables.
- Do not add internal hostnames, IP addresses, network details, or Facilities/SCADA implementation specifics to code, documentation, issues, or examples.
- Treat pumped seawater / Facilities and Yaquina water quality infrastructure as internal sources. Interact with them read-only unless the source owner explicitly approves otherwise.
- Do not send non-public data, internal documents, credentials, or meeting content to AI tools. If unsure whether material is public, leave it out and ask the team.
- See [CONTRIBUTING.md](CONTRIBUTING.md) for reporting and contribution guidance.

## To revisit as the project evolves

Add or update these instructions when the team establishes the relevant guidance or implementation:

- Design guide: link the source of truth for visual patterns, content tone, and accessibility decisions.
- Data integrations: document public-safe source configuration and expected behavior when a stream is unavailable.
- Deployment: document the hosting target, release steps, and rollback process once they are decided.
- Architecture: update the module map as the application grows or its structure changes.
