/**
 * Shots
 * @type {Object}
 */

export const GOLF_SCENE_CAMERA = {
  // Course thumbnail settings
  shot: { width: 480, height: 480, frames: 4, quality: 0.85 },
  // Hub backdrop timing & view angles
  panorama: {
    seconds: 10,
    fadeMs: 1800,
    dpr: 0.55,
    fov: 34,
    pitch: 0.7,
    yaw: 0.5,
    zoom: 0.36,
    // Extra distance share at start
    push: 0.2,
    swing: 0.18,
    swingSpeed: 0.07,
    far: 6,
    // Free flight per pixel
    fly: { look: 0.004, wheel: 0.002, maxPitch: 1.5 },
    fogNear: 1.1,
    fogFar: 3,
  },
  // End of a hole
  transition: {
    prep: 0.3,
    gather: 0.6,
    bounce: 0.5,
    // Delay between two players' hops
    stagger: 0.03,
    fly: 1.1,
    hop: 0.35,
    arc: 2.2,
    // Framing of the balls
    reach: 1.8,
    minReach: 6,
    // Tournament course climb height
    climb: 2.5,
  },
  // Course holes chained cup to tee
  map: {
    gap: 3,
    // Slab clearance between chained holes
    chainGap: 1.5,
    step: 0.5,
    maxReach: 80,
    turns: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
  },
} as const
