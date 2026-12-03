# Hamster Panic

**Play online:** https://emulkkon.github.io/hamster-panic/

A C64-inspired arcade game with hamsters and a microwave!

Hamster Panic is a lightweight, retro-style HTML5 arcade game designed for desktop and mobile devices. The game can be played directly in a web browser or installed as a Progressive Web App (PWA).

## Technologies

- **HTML5** – application structure and user interface.
- **CSS3** – responsive layouts, animations and device-specific styling.
- **Vanilla JavaScript** – game logic, collision physics, scoring and state management.
- **HTML5 Canvas** – real-time 2D graphics and rendering.
- **Web Audio API** – procedurally generated C64-inspired music and sound effects.
- **Pointer Events API** – mouse, touch and multi-touch controls.
- **Fullscreen API** – immersive gameplay on supported browsers.
- **Screen Orientation API** – landscape orientation on supported devices.
- **LocalStorage** – persistent player nickname and local preferences.
- **Progressive Web App (PWA)** – installable application with offline gameplay support.
- **Service Worker and Cache API** – network-first caching strategy.
- **Firebase Authentication** – anonymous player authentication.
- **Firebase Realtime Database** – global TOP 10 high scores.
- **Firebase REST API** – database communication.
- **Firebase Security Rules** – database access control and data validation.
- **Open Graph Protocol** – social media link previews.
- **WebP and Base64** – embedded, optimized cover artwork.
- **GitHub Pages** – static web hosting and deployment.

## Architecture

The entire game engine, user interface, graphics and audio generation are implemented in a single HTML file.

The application uses a serverless architecture. Firebase provides authentication and persistent high score storage, while GitHub Pages serves the static application files.

No dedicated backend server, build tools, package manager or frontend framework is required.

Firebase SDK modules are loaded dynamically. The game remains playable without an internet connection or Firebase availability.

## Progressive Web App

Hamster Panic can be installed directly from a supported web browser on Android, iOS and desktop operating systems.

The browser version and the installed PWA share the same source code, URL and backend.

The service worker uses a network-first caching strategy to retrieve the latest available game version while supporting offline gameplay.

## Global High Scores

The global leaderboard is implemented using Firebase Realtime Database and Anonymous Authentication.

- No manual registration or login required.
- Multiple entries per player are supported.
- Only qualifying TOP 10 scores are submitted by the game.
- Database-side access control and input validation.
- Indexed high score queries.
- Gameplay remains available when the backend is unavailable.

The database is hosted in the European Firebase region (`europe-west1`) using the Firebase Spark free plan.

## Project Structure

| File | Description |
|---|---|
| `index.html` | Complete game implementation |
| `manifest.json` | PWA configuration |
| `sw.js` | Service worker and caching logic |
| `icon-192.png` | Application icon |
| `icon-512.png` | High-resolution application icon |
| `cover.jpg` | Social media preview image |

## Deployment

The application is hosted on GitHub Pages. Updates are deployed by committing and pushing the static application files to the GitHub repository.

No compilation or build process is required.

## Design Principles

- Minimal dependencies.
- Lightweight implementation.
- Cross-platform compatibility.
- Offline-capable gameplay.
- Serverless backend.
- Zero hosting costs within the free service quotas.
- Retro C64-inspired graphics and audio.

## Development

Developed iteratively using AI-assisted software development with ChatGPT.
