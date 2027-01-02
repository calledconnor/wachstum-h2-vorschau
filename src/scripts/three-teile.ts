/* Die achtzehn Teile von three, die die Szene auf /raeume/ wirklich benutzt.
 * ---------------------------------------------------------------------
 * Vorher stand in haus.ts `await import('three')` - ein Namensraum-Import.
 * Der Buendler muss dafuer das vollstaendige Modul mit allen Exporten
 * liefern: gemessen 742 280 Byte roh, 184 310 Byte gzip, 443 exportierte
 * Namen. Gebraucht werden 18.
 *
 * Gemessen, nicht geschaetzt (drei Varianten mit dem Werkzeug des Projekts
 * gebaut; die Nachbildung des heutigen Standes traf das ausgelieferte
 * Buendel byteweise, samt Inhaltsschluessel DL7lddbi):
 *
 *   heute        742 280 B roh, 184 310 B gzip, 443 Namen
 *   nur die 18   545 155 B roh, 132 249 B gzip,  18 Namen
 *
 * Das sind rund 52 KB gzip weniger, ein Rueckgang des three-Buendels um
 * 28 Prozent. Das gerenderte Bild ist dabei BYTEIDENTISCH: dieselben
 * 73 Draw Calls, 126 Dreiecke, 120 Linien, 21 Geometrien, 3 Texturen,
 * 3 Programme, und dasselbe PNG mit demselben SHA-256.
 *
 * Warum eine eigene Datei mit STATISCHEN Importen und nicht einfach
 * `const { Scene, Mesh, ... } = await import('three')`: Eine
 * destrukturierende Zuweisung bricht still, wenn three einen Namen einmal
 * umbenennt - man bekommt `undefined` und einen Fehler irgendwo spaeter in
 * der Szene. Statische benannte Importe prueft TypeScript beim Bauen, ein
 * fehlender Name ist dann ein Uebersetzungsfehler. Die Datei wird weiter
 * dynamisch geladen, das spaete Laden kostet gemessen nichts an Bytes
 * (132 451 gegenueber 132 249 + 1 530).
 */
export {
  BoxGeometry,
  CanvasTexture,
  DirectionalLight,
  EdgesGeometry,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  Raycaster,
  Scene,
  Sprite,
  SpriteMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';
