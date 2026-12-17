# Animationen – statisches Inventar

| Element/Route | Technik/Auslöser | Quellbeleg | Status |
|---|---|---|---|
| Hero / | CSS heroTitel 1,1s und Claim 0,4s, Ken Burns 30s | home.css:50,61,71 | nicht abgespielt |
| Gemeinsame Foto-Loops | CSS photoLoop 32s, Ken Burns 26s | komponenten.css:224,232 | aktive Seiten und Reduce testen |
| Scroll-Reveal | IntersectionObserver, data-aus; laut STAND 320ms/12px | bewegung.ts | No-JS/Anker/Reduce testen |
| Wachstumsszene | CSS scroll timeline, Falter | Commit 4ac9f43, cac48d2 | kürzlich korrigiert, keine eigene Bildfolge |
| HRT Film/Ringe | CSS 1s/1,1s, view timeline | hrt.css:110–137 | Chromium/Safari/Reduce offen |
| HRT Kompass, Eskalation, Distanzringe, Zeitbalken | Grafik-Komponenten, scroll/interaktiv | src/components/grafik/ | Dauer/Frames/FPS offen |
| Räume Haus | Three.js dynamischer Import, WebGL2-Prüfung | Haus.astro:90–109, haus.ts:342–348 | Fallback/Visibility/Bundle/Keyboard offen |
| Ferien Jahresband | SVG statisch, responsive laut Commits | Jahresband.astro | sichtbare Darstellung offen |
| View Transitions | CSS, laut STAND B3 | src/styles | Fallback offen |

Keine Video-/Frame-/FPS-Messung, keine vollständige DOM-Animationsliste. Die alte nav-pill Animation ist CSS-Altbestand, tatsächliche Nutzung nicht festgestellt. F0 ergänzen.
