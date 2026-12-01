import type { ConcordatScene } from '@/composites/play/concordat/board/draw/types'
import { rgbText } from '@/core/lib/play/concordat'
import { seaAround, seaPath } from '@/core/lib/play/concordat/navy/path'
import type { ConcordatMap } from '@/types/games/concordat'
import { CONCORDAT_ART } from '@/declarations/play/concordat/art'
import { drawUnit, lengthOf, pixelAt } from '@/composites/play/concordat/board/draw/units/drawBoat'
import { drawTrain } from '@/composites/play/concordat/board/draw/units/drawTrain'
import { drawShipBadge } from '@/composites/play/concordat/board/draw/units/drawShipBadge'
import {
  ConcordatPhases,
  ConcordatPowers,
  ConcordatShipKinds,
} from '@/utils/constants/games/concordat'

const { pawn, frame, arrow, ship: look } = CONCORDAT_ART

// Tile centre on screen
const centerOf = (scene: ConcordatScene, tile: number): [number, number] => {
  const { camera, client } = scene
  const column = tile % client.map.width
  const row = (tile - column) / client.map.width

  return [camera.x + (column + 0.5) * camera.scale, camera.y + (row + 0.5) * camera.scale]
}

// Round pawn: coloured head, pale ring, shadow
const drawPawn = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: readonly number[],
  isMine: boolean
): void => {
  context.fillStyle = rgbText(frame.shadow, 0.35)
  context.beginPath()
  context.ellipse(x + size * 0.15, y + size * 0.55, size * 0.7, size * 0.3, 0, 0, Math.PI * 2)
  context.fill()
  context.lineWidth = pawn.ring * (isMine ? 1.6 : 1)
  context.strokeStyle = rgbText(frame.rgb)
  context.fillStyle = rgbText(color)
  context.beginPath()
  context.arc(x, y, size * 0.55, 0, Math.PI * 2)
  context.fill()
  context.stroke()
}

/**
 * One pawn per nation, on its capital or on its start while picking
 * @param {CanvasRenderingContext2D} context - Canvas
 * @param {ConcordatScene} scene - Frame data
 * @return {void}
 */

export const drawPawns = (context: CanvasRenderingContext2D, scene: ConcordatScene): void => {
  const { camera, client, colors } = scene
  const size = Math.min(pawn.max, Math.max(pawn.min, camera.scale * pawn.base))
  const isPicking = client.phase === ConcordatPhases.Picking

  for (const player of client.players) {
    const tile = isPicking ? player.start : player.capital
    if (!player.alive || tile < 0) continue
    if (player.kind !== ConcordatPowers.Human && camera.scale < pawn.aiScale) continue
    const [x, y] = centerOf(scene, tile)
    drawPawn(context, x, y, size, colors[player.id], player.id === client.me)
  }
}

// Last tile of each ship and when it got there, for the glide
const voyages = new Map<
  number,
  { tile: number; from: number; at: number; span: number; heading: number }
>()

// Where a ship is between its previous tile and its tile, and which way it points
const voyageOf = (
  id: number,
  tile: number,
  now: number
): { from: number; glide: number; angle: (scene: ConcordatScene) => number; isMoving: boolean } => {
  const known = voyages.get(id)
  if (!known) voyages.set(id, { tile, from: tile, at: now, span: 600, heading: 0 })
  const voyage = voyages.get(id)!

  // A new tile starts a glide as long as the last wait
  if (voyage.tile !== tile) {
    voyage.span = Math.min(2000, Math.max(120, now - voyage.at))
    voyage.from = voyage.tile
    voyage.tile = tile
    voyage.at = now
  }
  const glide = voyage.from === tile ? 1 : Math.min(1, (now - voyage.at) / voyage.span)

  return {
    from: voyage.from,
    glide,
    isMoving: now - voyage.at < voyage.span * 2 && voyage.from !== tile,
    angle: (scene) => {
      if (voyage.from !== tile) {
        const [fromX, fromY] = centerOf(scene, voyage.from)
        const [toX, toY] = centerOf(scene, tile)
        voyage.heading = Math.atan2(toY - fromY, toX - fromX)
      }

      return voyage.heading
    },
  }
}

// Sea course of each transport, found once from where it was first seen
const courses = new Map<number, { landing: number; way: number[] }>()

// Tiles still to cross, from the ship on
const courseOf = (map: ConcordatMap, id: number, tile: number, landing: number): number[] => {
  let course = courses.get(id)
  if (!course || course.landing !== landing) {
    course = { landing, way: seaPath(map, [tile], seaAround(map, landing)) ?? [] }
    courses.set(id, course)
  }

  return course.way.slice(Math.max(0, course.way.indexOf(tile)))
}

/**
 * Ships as hulls at any zoom, with their course to the far shore
 * @param {CanvasRenderingContext2D} context - Canvas
 * @param {ConcordatScene} scene - Frame data
 * @return {void}
 */

export const drawStructures = (context: CanvasRenderingContext2D, scene: ConcordatScene): void => {
  const { camera, client, colors } = scene
  const pixel = pixelAt(camera.scale)

  // A sunk ship forgets its voyage
  if (voyages.size > client.ships.length) {
    const alive = new Set(client.ships.map((ship) => ship.id))
    for (const id of voyages.keys()) if (!alive.has(id)) voyages.delete(id)
    for (const id of courses.keys()) if (!alive.has(id)) courses.delete(id)
  }

  for (const ship of client.ships) {
    const [x, y] = centerOf(scene, ship.tile)

    // Dotted course over the water toward the coast it lands on
    if (ship.kind === ConcordatShipKinds.Transport && ship.landing >= 0) {
      const way = courseOf(client.map, ship.id, ship.tile, ship.landing)
      context.save()
      context.setLineDash(arrow.dash)
      context.lineWidth = 2
      context.lineJoin = 'round'
      context.strokeStyle = rgbText(colors[ship.owner] ?? frame.shadow, 0.8)
      context.beginPath()
      context.moveTo(x, y)
      for (const tile of way) context.lineTo(...centerOf(scene, tile))
      context.lineTo(...centerOf(scene, ship.landing))
      context.stroke()
      context.restore()
    }
    // Glides from the last tile to this one, heading along the move
    const { from, glide, angle, isMoving } = voyageOf(ship.id, ship.tile, scene.now)
    const [fromX, fromY] = centerOf(scene, from)
    const at = [fromX + (x - fromX) * glide, fromY + (y - fromY) * glide]
    const color = colors[ship.owner] ?? frame.shadow
    if (ship.kind === ConcordatShipKinds.Train) {
      drawTrain(context, at[0], at[1], camera.scale, angle(scene), color)
      continue
    }
    drawUnit(
      context,
      at[0],
      at[1],
      pixel,
      angle(scene),
      color,
      ship.kind,
      scene.now,
      ship.id,
      isMoving
    )
    if (ship.kind === ConcordatShipKinds.Trade) continue

    // The tag keeps a floor so a far boat stays readable
    const hull = Math.max(look.min, lengthOf(ship.kind, pixel))
    drawShipBadge(context, at[0], at[1], hull, color, ship.kind, ship.hp, ship.vet)
  }
}
