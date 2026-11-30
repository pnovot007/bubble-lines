// ─────────────────────────────────────────────────────────────
//  BUBBLE LINES — Game Configuration
//  Edit the values below to customize the game, then reload
//  the page. All values are optional; any missing or invalid
//  value falls back to the built-in default.
// ─────────────────────────────────────────────────────────────

const GAME_CONFIG = {

  // ── Animation ───────────────────────────────────────────────
  animation: {
    stepMs: 45,    // ms per path step during bubble movement. Lower = faster. Range: 10–200.
  },

  // ── Board ──────────────────────────────────────────────────
  board: {
    size: 9,             // Grid size (board is size × size cells). Default value.
    sizeMin: 5,          // Smallest board the player may choose in the UI.
    sizeMax: 14,         // Largest board the player may choose in the UI.
    cellSize: 52,        // Cell size in pixels. Range: 24–100.
    gap: 4,              // Gap between cells in pixels.
  },

  // ── Rules ───────────────────────────────────────────────────
  rules: {
    lineLength: 5,       // Bubbles needed in a row/column/diagonal to clear. Range: 4–9.
    spawnPerMove: 3,     // New bubbles appearing after a non-clearing move. Range: 1–9.
    startingBubbles: 5,  // Bubbles on the board at the start of a game. Range: 0–30.
    colorCount: 7,       // Number of distinct colors in play. Range: 3–7.
    diagonalLines: true, // Whether diagonals count as lines.
    pointsPerBubble: 10, // Base score per cleared bubble.
    lengthBonus: 10,      // Extra points per bubble beyond lineLength.
  },

  // ── Colors (bubble skins) ───────────────────────────────────
  // CSS backgrounds. The first `rules.colorCount` entries are used.
  // Add or edit freely — each entry is one bubble color.
  palette: [
    'radial-gradient(circle at 30% 30%, #ff9aa2, #e74c3c)',   // red
    'radial-gradient(circle at 30% 30%, #a8e6ff, #2980b9)',   // blue
    'radial-gradient(circle at 30% 30%, #ffe69b, #f1c40f)',   // yellow
    'radial-gradient(circle at 30% 30%, #b8ff9b, #27ae60)',   // green
    'radial-gradient(circle at 30% 30%, #e0b3ff, #8e44ad)',   // purple
    'radial-gradient(circle at 30% 30%, #ffb3d9, #d63f8c)',   // pink
    'radial-gradient(circle at 30% 30%, #ffffff, #95a5a6)',   // white
  ],

  // ── Appearance (theme) ─────────────────────────────────────
  theme: {
    background: '#1a1a2e',
    panel: '#16213e',
    cell: '#0f3460',
    cellHover: '#164a8a',
    cellSelected: '#e94560',
    scoreColor: '#ffd700',
    buttonColor: '#e94560',
    buttonHover: '#ff5c77',
    title: '🫧 BUBBLE LINES',
    showNextPreview: true, // Show the upcoming bubble colors.
    showBestScore: true,   // Track and display the best score (localStorage).
    showSizePicker: true,  // Show the board-size selector in the UI.

    // ── Game Over banner ──────────────────────────────────────
    banner: {
      overlayColor:  '#e94560',  // "GAME OVER" text + border/glow color.
      scoreColor:    '#ffd700',  // Final score number color.
      // Background gradient — any CSS colors, from top-left to bottom-right:
      backgroundFrom: '#1a1a3e',
      backgroundTo:   '#2d0a1e',
      // Backdrop behind the banner: CSS color, alpha allowed.
      backdropColor:  'rgba(10, 10, 30, .82)',
      // Glow strength around the banner: 0 (off) to 100.
      glowStrength:   50,
    },
  },
};
