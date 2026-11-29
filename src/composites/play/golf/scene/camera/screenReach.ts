import { Vector3 } from 'three'
import type { Camera } from 'three'

import { GOLF_SETTINGS } from '@/declarations/play/golf/settings'

const { aim } = GOLF_SETTINGS

// Reused on every pointer move
const projected = new Vector3()

/**
 * Screen pixels between a spot of the course and the pointer
 * @param {Camera} view - Camera
 * @param {DOMRect} box - Canvas bounds
 * @param {Vector3} spot - Course spot
 * @param {PointerEvent} event - Pointer
 * @return {number} - Pixels
 */

const screenReach = (view: Camera, box: DOMRect, spot: Vector3, event: PointerEvent): number => {
  projected.copy(spot).project(view)

  return Math.hypot(
    event.clientX - box.left - ((projected.x + 1) / 2) * box.width,
    event.clientY - box.top - ((1 - projected.y) / 2) * box.height
  )
}

/**
 * Power of a pull read on screen, the same at any zoom or camera height
 * @param {Camera} view - Camera
 * @param {HTMLElement} element - Canvas
 * @param {Vector3} ball - Own ball
 * @param {PointerEvent} event - Pointer
 * @return {number} - Share of full power
 */

export const screenPower = (
  view: Camera,
  element: HTMLElement,
  ball: Vector3,
  event: PointerEvent
): number => {
  const box = element.getBoundingClientRect()

  return Math.min(1, screenReach(view, box, ball, event) / (box.height * aim.pullScreen))
}

/**
 * Ball caught: near on the ground, or under the finger however far the camera stands
 * @param {Camera} view - Camera
 * @param {HTMLElement} element - Canvas
 * @param {{ ball: Vector3, point: Vector3 }} found - Own ball and ground point pressed
 * @param {PointerEvent} event - Pointer
 * @return {boolean} - Caught
 */

export const isBallGrabbed = (
  view: Camera,
  element: HTMLElement,
  { ball, point }: { ball: Vector3; point: Vector3 },
  event: PointerEvent
): boolean =>
  point.distanceTo(ball) <= aim.grabRadius ||
  screenReach(view, element.getBoundingClientRect(), ball, event) <= aim.grabPixels
