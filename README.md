CS 549 Group 5 · Herik Patel, Jenish Patel, Sneha Javalekar, Soumya Vajahhala

A browser simulator that shows how people evacuate a building and how smarter routing helps when exits get crowded, blocked or cut off by fire. It is a research prototype, not a safety-planning tool.

**Live demo:** https://adaptive-crowd-and-evacuation-simul.vercel.app/

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev        # development server
npm run build      # production build
npm test           # unit tests
npm run test:browser
```

## Features

- **Layouts:** Distributed wings, the original bottleneck, five campus buildings (lecture hall, corridor, office, dining, library), and the SHI Stadium.
- **Pathfinding:** A*, Lazy Theta*, Dijkstra, Greedy best-first, BFS.
- **Routing strategies:** Shortest Path, Congestion Aware (re-routes around crowds), and Shared Flow Field (one map for everyone).
- **Local movement:** predictive steering (default) or ORCA.
- **Scenarios:** all exits open, block Exit A mid-run, or a spreading fire with smoke.
- **Crowds:** 100 to 500 people in buildings and up to 1,000 in the stadium, with optional slow walkers and groups.
- **Views:** 2D and 3D of the same running simulation.
- **Tools:** save and load layouts, draw furniture and start zones, and compare strategies side by side with CSV export.
- **Deterministic:** seed 549 gives the same run every time.

## How routing stays stable

Congestion-aware routing can make people keep switching exits. Five guards prevent that: a 750 ms cooldown, switching only to a route under 85% of the current cost, at most five replans per step, comparing both routes on the same density snapshot, and an urgent queue for blocked exits.

## Project structure

```text
src/
  maps/          building and stadium layouts
  pathfinding/   search algorithms, congestion router, flow field
  simulation/    agents, fire, crowd mix, experiments, comparison
  collision/     body movement and collision checks
  rendering/     2D canvas and 3D (three.js) views
  ui/            controls and panels
tests/           unit and browser tests
docs/            design notes, experiments and validation
```

## More detail

- [Agent behaviour and collisions](docs/AGENT_BEHAVIOR.md)
- [Shared flow field](docs/SHARED_FLOW_FIELD.md)
- [ORCA](docs/ORCA.md)
- [Stadium experiments](docs/STADIUM_EXPERIMENTS.md)
- [Validation results](docs/VALIDATION.md)

## Limitations

Speeds, geometry and crowd behaviour are simplified assumptions and have not been validated against real evacuations.
