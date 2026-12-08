# Rishikash S: Portfolio Website

A static, responsive portfolio built with HTML, CSS, JavaScript, and Three.js. No build step, no paid services, and no dependencies to install.

## Files

```
rishikash-portfolio/
├── index.html   Page structure and content
├── styles.css   Layout, glass cards, animations, responsive rules
├── script.js    Loader, navigation, scroll reveal, 3D hero, contact form
└── README.md    This file
```

## Run on Windows

1. Put the `rishikash-portfolio` folder somewhere easy to find, such as `Documents`.
2. Open the folder, click the address bar, type `cmd`, and press Enter. A command window opens in that folder.
3. Start a local server with Python (already included with most Python installs):

   ```
   python -m http.server 8000
   ```

   If `python` is not recognized, try `py -m http.server 8000`.
4. Open your browser and go to `http://localhost:8000`.
5. Stop the server with `Ctrl + C` when you are done.

You can also double-click `index.html` to open it directly. The page works that way too, but a local server is more reliable for fonts and for the 3D scene.

Three.js and the Google fonts load from the internet, so you need a connection the first time.

## Before you publish: fill in your details

Search the files for these placeholders and replace them:

| What | Where | Notes |
|---|---|---|
| Email address | `script.js` (`CONTACT_EMAIL`), `index.html` (the email card) | Used by the contact form and the email link |
| GitHub profile | `index.html`, Contact section | Replace `href="#"` with your URL |
| LinkedIn profile | `index.html`, Contact section | Replace `href="#"` with your URL |
| MENTORA AI repository and demo | `index.html`, MENTORA AI card | Remove "Live Demo" if there is no deployed version |
| Task Management repository and demo | `index.html`, Task Management card | Remove "Live Demo" until it is deployed |

Any link still set to `href="#"` is a placeholder. Clicking it logs a note in the browser console.

The page does not include a project status, dates, grades, achievements, or work experience, because none were provided. Add them yourself if you want them shown.

## Contact form

The form opens the visitor's email app with their message filled in, addressed to `CONTACT_EMAIL`. It needs no server and no account.

If you later want messages to arrive without opening a mail app, a free form service such as Formspree can receive submissions. You would then set the form's `action` attribute in `index.html` to the URL they give you and change the submit handler in `script.js`.

## Performance and accessibility

- The 3D hero uses about 320 particles on desktop and 180 on phones, and renders at most 1.5x device pixel ratio.
- Rendering pauses when the hero is scrolled out of view.
- If WebGL is unavailable, the page shows a gradient background instead of the 3D scene.
- If the visitor has reduced motion turned on in their operating system, animations are turned off and the hero shows a still frame.
- The layout works on phones, tablets, and desktops, with a menu button on small screens.

## Troubleshooting

- **Blank hero area:** your graphics driver or browser may have WebGL turned off. The gradient fallback should appear instead. Updating the graphics driver or enabling hardware acceleration in your browser settings usually fixes it.
- **Page stuck on the loader:** a slow connection can delay the Three.js download. Wait a few seconds, then refresh.
- **Port 8000 already in use:** use another number, such as `python -m http.server 8080`, and open `http://localhost:8080`.
