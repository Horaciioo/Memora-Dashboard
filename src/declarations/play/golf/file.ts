import aimFile from '@/configurations/play/golf/aim.json'
import cameraFile from '@/configurations/play/golf/camera.json'
import chaosFile from '@/configurations/play/golf/chaos.json'
import freeCameraFile from '@/configurations/play/golf/freeCamera.json'
import generalFile from '@/configurations/play/golf/general.json'
import gridFile from '@/configurations/play/golf/grid.json'
import holeSecondsFile from '@/configurations/play/golf/holeSeconds.json'
import holesFile from '@/configurations/play/golf/holes.json'
import maxStrokesFile from '@/configurations/play/golf/maxStrokes.json'
import obstaclesFile from '@/configurations/play/golf/obstacles.json'
import orbsFile from '@/configurations/play/golf/orbs.json'
import parFile from '@/configurations/play/golf/par.json'
import physicsFile from '@/configurations/play/golf/physics.json'
import powersFile from '@/configurations/play/golf/powers.json'
import renderFile from '@/configurations/play/golf/render.json'
import surfacesFile from '@/configurations/play/golf/surfaces.json'
import tournamentFile from '@/configurations/play/golf/tournament.json'

// Golf configuration, one file per system
const file = {
  ...generalFile,
  holeSeconds: holeSecondsFile,
  maxStrokes: maxStrokesFile,
  holes: holesFile,
  par: parFile,
  physics: physicsFile,
  surfaces: surfacesFile,
  orbs: orbsFile,
  powers: powersFile,
  chaos: chaosFile,
  grid: gridFile,
  obstacles: obstaclesFile,
  tournament: tournamentFile,
  camera: cameraFile,
  freeCamera: freeCameraFile,
  aim: aimFile,
  render: renderFile,
}

export default file
