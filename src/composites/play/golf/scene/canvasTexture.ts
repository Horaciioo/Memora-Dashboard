import { CanvasTexture, Color, NoColorSpace, SRGBColorSpace } from 'three'

/**
 * Texture painted on a canvas
 * @param {number} width - Pixels across
 * @param {number} height - Pixels down
 * @param {(context: CanvasRenderingContext2D) => void} paint - Drawing
 * @return {CanvasTexture} - Texture
 */

export const canvasTexture = (
  width: number,
  height: number,
  paint: (context: CanvasRenderingContext2D) => void
): CanvasTexture => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (context) paint(context)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace

  return texture
}

/**
 * Alpha map painted in screen greys
 * @param {number} width - Pixels across
 * @param {number} height - Pixels down
 * @param {(context: CanvasRenderingContext2D) => void} paint - Drawing
 * @return {CanvasTexture} - Alpha map
 */

export const alphaTexture = (
  width: number,
  height: number,
  paint: (context: CanvasRenderingContext2D) => void
): CanvasTexture => {
  const texture = canvasTexture(width, height, (context) => {
    paint(context)
    const image = context.getImageData(0, 0, width, height)
    const tone = new Color()
    for (let at = 0; at < image.data.length; at += 4) {
      const grey = image.data[at + 1] / 255
      image.data.fill(tone.setRGB(grey, grey, grey, SRGBColorSpace).r * 255, at, at + 3)
    }
    context.putImageData(image, 0, 0)
  })
  texture.colorSpace = NoColorSpace

  return texture
}
