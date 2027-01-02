// Alle SVG-Symbole der Seite. Erzeugt aus den bisherigen HTML-Dateien (Runde 16, Paket A).
// Schlüssel = Symbol-Kennung, Wert = Attribute und Innenleben wie bisher.
// Abschlusspruefung, C-018: i-calendar, i-check, i-info und i-users standen
// hier, ohne dass eine Seite sie je anfordert. Ausgeliefert wurden sie nie -
// Sprite.astro nimmt je Seite nur die wirklich gebrauchten auf, gemessen 14
// von damals 25. Tote Zeilen, die benutzt aussehen, kosten trotzdem: beim
// naechsten Mal sucht jemand, wo i-check hin ist. Entfernt.
export const SYMBOLE = {
  "h-herz": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <path d=\"M12 20.3C8.6 17.8 4 14.6 4 10.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 8 2.4c0 4.2-4.6 7.4-8 9.9Z\"/>\n    <path d=\"M6.6 12.4h2.6l1.3-2.3 1.9 4.3 1.3-2.6h2.9\"/>" },
  "h-schild": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <path d=\"M12 3.5 19.5 6v5.6c0 4.2-3 7.2-7.5 8.9-4.5-1.7-7.5-4.7-7.5-8.9V6Z\"/>\n    <path d=\"M8.6 11.8 11 14.3l4.4-4.6\"/>" },
  "h-sprechen": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <path d=\"M3.5 5.5h11v7h-6l-3 2.6v-2.6h-2Z\"/>\n    <path d=\"M9.5 15.5h11v-7h-3\"/>" },
  "h-tausch": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <path d=\"M4 9h13M13.5 5.5 17 9l-3.5 3.5\"/>\n    <path d=\"M20 15H7M10.5 11.5 7 15l3.5 3.5\"/>" },
  "h-wellen": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <path d=\"M3 8.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0\"/>\n    <path d=\"M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0\"/>\n    <path d=\"M3 17.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0\"/>" },
  "h-ziel": { attr: " viewBox=\"0 0 24 24\"", inhalt: "\n    <circle cx=\"12\" cy=\"12\" r=\"8.2\"/><circle cx=\"12\" cy=\"12\" r=\"4.6\"/>\n    <circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/>" },
  "i-arrow": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M7 17 17 7M9 7h8v8\"/>" },
  "i-cart": { attr: " viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"", inhalt: "<path d=\"M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6\"/><circle cx=\"10\" cy=\"20\" r=\"1.3\"/><circle cx=\"18\" cy=\"20\" r=\"1.3\"/>" },
  "i-chevron": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M6 9l6 6 6-6\"/>" },
  "i-chevrons": { attr: " viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"", inhalt: "<path d=\"M5 5l7 7-7 7M13 5l7 7-7 7\"/>" },
  "i-clock": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>" },
  "i-close": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M6 6l12 12M18 6L6 18\"/>" },
  "i-facebook": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M14 8.5h2.5V5H14c-2.2 0-4 1.8-4 4v2H8v3.5h2V21h3.5v-6.5H16l.5-3.5h-3V9c0-.6.4-1 1-1Z\"/>" },
  "i-instagram": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.2\" cy=\"6.8\" r=\".6\" fill=\"currentColor\" stroke=\"none\"/>" },
  "i-mail": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/>" },
  "i-menu": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M4 6h16M4 12h16M4 18h16\"/>" },
  "i-phone": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M7 3.5c1 0 2.8 3 2.8 4s-1.5 1.8-1.5 2.8c0 2 3.4 5.4 5.4 5.4 1 0 1.8-1.5 2.8-1.5s4 1.8 4 2.8c0 1.5-1.5 3-3 3-6 0-13-7-13-13 0-1.5 1.5-3 2.5-3.5Z\"/>" },
  "i-pin": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<path d=\"M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z\"/><circle cx=\"12\" cy=\"9\" r=\"2.4\"/>" },
  "i-play": { attr: " viewBox=\"0 0 24 24\" fill=\"currentColor\"", inhalt: "<path d=\"M8 5v14l11-7z\"/>" },
  "i-search": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m20 20-4.5-4.5\"/>" },
  "i-youtube": { attr: " viewBox=\"0 0 24 24\"", inhalt: "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3\"/><path d=\"M10.5 9.5v5l4.5-2.5-4.5-2.5Z\" fill=\"currentColor\" stroke=\"none\"/>" },
};
