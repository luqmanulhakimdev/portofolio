# Luqmanul Hakim — Portfolio

Personal portfolio website for **Luqmanul Hakim**, a Software Engineer focused on reliable web applications, backend systems, and payment platforms.

## Features

- **Main Portfolio (`index.html`)**:
  - Hero, About (with interactive neural network canvas), Technical Toolkit, Career Path / Experience, Selected Work & Projects (3-column grid), AI Labs (live web apps with previews), and Contact.
- **Humanoid Robotics Simulator (`humanoid.html`)**:
  - Interactive 360° 3D bipedal humanoid robot prototype (Unit LH-H1 "AURA") built with Three.js WebGL, featuring real-time walking/squat/dexterity kinematics, X-Ray blueprint shell, Exploded CAD view, pan/zoom/orbit controls, and part-by-part engineering dimensions & material datasheets.
- **Intermezzo (`intermezzo.html`)**:
  - Off-the-terminal stories about easy-pace running and mountain trails across Java, featuring a keyboard-accessible photo lightbox and subtle 3D card tilt.
- **Byte Runner 404 (`game.html` & `404.html`)**:
  - An interactive HTML5 Canvas cyberpunk runner mini-game with keyboard and mobile touch controls.

## Project Structure

```text
.
├── index.html                  # Main portfolio page
├── intermezzo.html             # Running & mountain trails stories
├── game.html                   # Byte Runner 404 mini-game
├── 404.html                    # Custom 404 fallback (Byte Runner 404)
├── assets/
│   ├── css/
│   │   ├── styles.css          # Main portfolio styles
│   │   ├── intermezzo.css      # Intermezzo page styles
│   │   └── game.css            # Mini-game styles
│   ├── js/
│   │   ├── nav.js              # Shared mobile navigation & footer year
│   │   ├── main.js             # Neural network background canvas
│   │   ├── intermezzo.js       # Lightbox modal & 3D tilt effects
│   │   └── game.js             # Byte Runner 404 game engine
│   ├── images/
│   │   └── ailabs/             # Optimized WebP previews for AI Labs
│   └── cv/
│       └── Resume - Luqmanul Hakim.pdf
└── .github/workflows/
    └── static.yml              # GitHub Pages static deployment
```

## Local Preview

Serve the repository using any static HTTP server, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
