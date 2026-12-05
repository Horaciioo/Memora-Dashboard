import { CONCORDAT } from '@/declarations/play/concordat/rules'

/**
 * Concordat map as board game
 * @type {Object}
 */

export const CONCORDAT_ART = {
  // Nation colours
  nation: { hueStart: 8, hueStep: 137.5, saturation: 0.5, lightness: [0.58, 0.5] },
  // Territory alpha
  territory: { fill: 0.5, edge: 0.85, edgeShade: 0.72 },
  // Board frame around the paper map
  frame: { size: 0.9, min: 8, max: 18, rgb: [148, 152, 154], shadow: [14, 30, 44] },
  // Hard drop shadow of the frame
  drop: { x: 6, y: 8, alpha: 0.42 },
  // Camera limits in pixels per tile
  zoom: {
    max: 12,
    fit: 0.94,
    out: 0.5,
    divisor: 600,
    pinchBoost: 10,
    deadZone: 2,
    keyStep: 0.4,
    pan: 80,
    // View share pannable past map
    overscroll: 0.5,
    glide: 110,
  },
  // Zoom steps that unlock details
  detail: { buildings: 0.8 },
  // Boat motion & colours
  boat: {
    bobMs: 520,
    bob: 0.05,
    sway: 0.05,
    wake: [236, 244, 248],
    rim: [244, 248, 250],
    gun: [40, 52, 60],
    deck: [196, 168, 124],
    plank: [150, 122, 84],
    shadow: [14, 40, 58],
    cargo: [228, 224, 214],
    flag: [255, 255, 255],
    // Tiles per second at best
    glide: 1,
    wakeMs: 1100,
  },
  // Pixel sprites smallest pixel
  sprite: { minPixel: 2, perScale: 0.3, tradeGrow: 1.7 },
  // Building token
  token: { base: 4.4, min: 24, max: 76, ring: 2, glyph: 0.7, pip: 0.08, badge: 0.27 },
  // Missile trail
  strike: {
    arc: 0.28,
    trail: 0.12,
    ring: 2.5,
    red: [196, 56, 52],
    dark: [58, 34, 40],
    fallout: 0.22,
  },
  // War on map bursts per kind
  war: {
    bursts: {
      heavy: { ms: 3200, reach: 0.95, puffs: 14, sparks: 22, shake: 12, flash: 0.55 },
      missile: { ms: 2200, reach: 0.9, puffs: 9, sparks: 14, shake: 6, flash: 0.3 },
      rocket: { ms: 1500, reach: 0.85, puffs: 5, sparks: 9, shake: 3, flash: 0.12 },
      shell: { ms: 1100, reach: 0.8, puffs: 3, sparks: 6, shake: 1.6, flash: 0 },
      flak: { ms: 800, reach: 1, puffs: 2, sparks: 7, shake: 0, flash: 0 },
      wreck: { ms: 2400, reach: 1, puffs: 5, sparks: 8, shake: 1.5, flash: 0 },
    },
    // Smallest burst on screen
    minBurst: 12,
    flakSize: 20,
    shakeMs: 550,
    fire: { core: [255, 246, 200], mid: [255, 178, 40], edge: [226, 74, 20], smoke: [46, 40, 40] },
    // Missile body & flame size
    missile: {
      length: 15,
      heavyLength: 22,
      flame: 11,
      puffs: 16,
      puffStep: 0.014,
      interceptTicks: 20,
    },
    // Aircraft on screen
    plane: { size: 2.8, min: 16, max: 36, trail: 10, trailStep: 2.4, shadow: 0.22, rotor: 0.045 },
    // Shot lines last this many ticks
    tracerTicks: 9,
    tracer: [255, 232, 140],
    interceptor: [255, 255, 255],
    // Scar sprite & burn timing
    scar: { sprite: 96, grow: 1.15, burnTicks: 900, alpha: 0.78, pulseMs: 380 },
    // Mood from clock & land taken
    mood: {
      rise: 4500,
      fall: 12000,
      clock: { minutes: 24, weight: 0.22 },
      claimed: 0.22,
      scars: { count: 70, weight: 0.4 },
      live: { count: 8, weight: 0.2 },
      fallout: { count: 8, weight: 0.14 },
      min: 0.02,
    },
    // Atmosphere at full tension
    air: {
      dim: [138, 118, 112],
      dimAlpha: 0.5,
      grey: [118, 112, 110],
      greyAlpha: 0.42,
      vignette: [20, 10, 10],
      vignetteAlpha: 0.62,
      smoke: { max: 14, size: 0.55, speed: 0.012, alpha: 0.16 },
      embers: { max: 70, speed: 0.03, alpha: 0.8 },
      flash: { everyMs: 2600, minTension: 0.2, ms: 420, size: 0.07 },
    },
  },
  // Nation names
  label: {
    share: 0.2,
    min: 11,
    max: 30,
    minTiles: 28,
    troopSize: 0.62,
    troopGap: 0.78,
    stroke: 4,
    halo: [246, 249, 250],
    ink: [28, 40, 50],
  },
  // Pawn over a capital
  pawn: { base: 1.7, min: 8, max: 20, ring: 2.4, aiScale: 4 },
  // Smallest boat on screen
  ship: { min: 22, badge: { radius: 0.4, lift: 0.85, rim: 1.5 } },
  // Train cars & rail width
  train: { cars: 3, width: 1.7, length: 2.4, gap: 0.35, max: 16 },
  // Rails width casing & colours
  rails: {
    min: 3,
    max: 9,
    base: 0.3,
    casing: [24, 26, 30],
    core: [250, 250, 250],
    shade: 0.45,
    tint: 0.55,
    cut: [196, 92, 80],
    ghost: [120, 126, 134],
    ghostAlpha: 0.55,
    dash: [0.55, 0.45],
  },
  // Trade lines width from zoom
  routes: {
    min: 1.5,
    max: 5,
    base: 0.28,
    arc: 0.12,
    alpha: 0.85,
    casing: 0.7,
    halo: 2.5,
    cut: [150, 150, 150],
    dash: [6, 6],
    pulse: 0.9,
    pulseMs: 3000,
    pulseSlow: 6,
  },
  // Arrow of a corps
  arrow: {
    min: 2,
    max: 9,
    scale: 0.012,
    dash: [10, 7],
    speed: 0.04,
    head: 1.7,
    alarm: [214, 76, 64],
    alarmWidth: 1.5,
    label: 11,
  },
  // Target ring & emoji bubble
  signal: {
    target: [214, 76, 64],
    radius: 16,
    line: 3,
    pulse: 0.006,
    emoji: 20,
    seconds: 5,
    lift: 34,
    rise: 22,
  },
  // Hover wash over a nation
  wash: { alpha: 0.28, rgb: [255, 255, 255] },
  pick: { fill: 0.22, line: 2.5, rgb: [255, 255, 255] },
  // Province lines & names on the paper
  paper: { line: [30, 52, 64], alpha: 0.28, ownDark: 0.55, name: [32, 48, 58], nameAlpha: 0.7 },
  // Conquest front lifetime & spread
  flash: { ms: 700, spread: 260, minSpread: 90, lift: 0.18, alpha: 0.4, minScale: 1.2, cap: 12000 },
  // Click echo lifetime & ripple
  mark: { ms: 9000, ripple: 700, reach: 46, goal: 12, red: [214, 76, 64] },
  // Pixel ratio cap of the canvas
  maxDpr: 2,
  // Frames per second while something moves
  fps: 30,
  // Start radius in tiles
  startRadius: Math.sqrt(CONCORDAT.map.start.tiles / Math.PI),
  // Tiles changed trigger repaint
  repaintShare: 0.15,
  // Label recompute rhythm
  labelMs: 2500,
  // Engagement slider
  engage: { min: 1, max: 100, step: 1, initial: 20, hotkeyStep: 5 },
  // Floating boxes over the map
  menu: { width: 240, height: 290, gap: 12 },
  strikeMenu: { width: 240, height: 140 },
  tip: { width: 240, height: 96, gap: 16 },
  // Tiles seen from top on nation
  focusTiles: 480,
  minimap: { width: 224, border: 2, frame: 'rgb(148 152 154)' },
} as const
