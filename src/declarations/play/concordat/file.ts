import airFile from '@/configurations/play/concordat/air.json'
import botsFile from '@/configurations/play/concordat/bots.json'
import buildingsFile from '@/configurations/play/concordat/buildings.json'
import diplomacyFile from '@/configurations/play/concordat/diplomacy.json'
import durationMinutesFile from '@/configurations/play/concordat/durationMinutes.json'
import eventsFile from '@/configurations/play/concordat/events.json'
import featuresFile from '@/configurations/play/concordat/features.json'
import frontFile from '@/configurations/play/concordat/front.json'
import generalFile from '@/configurations/play/concordat/general.json'
import historyFile from '@/configurations/play/concordat/history.json'
import mapFile from '@/configurations/play/concordat/map.json'
import meritFile from '@/configurations/play/concordat/merit.json'
import modesFile from '@/configurations/play/concordat/modes.json'
import navyFile from '@/configurations/play/concordat/navy.json'
import powersFile from '@/configurations/play/concordat/powers.json'
import protectionMinutesFile from '@/configurations/play/concordat/protectionMinutes.json'
import scoreFile from '@/configurations/play/concordat/score.json'
import simFile from '@/configurations/play/concordat/sim.json'
import sizesFile from '@/configurations/play/concordat/sizes.json'
import speedsFile from '@/configurations/play/concordat/speeds.json'
import startTroopsRangeFile from '@/configurations/play/concordat/startTroopsRange.json'
import teamCountFile from '@/configurations/play/concordat/teamCount.json'
import techFile from '@/configurations/play/concordat/tech.json'
import terrainsFile from '@/configurations/play/concordat/terrains.json'
import tradeFile from '@/configurations/play/concordat/trade.json'
import victoryFile from '@/configurations/play/concordat/victory.json'
import weaponsFile from '@/configurations/play/concordat/weapons.json'
import zonesFile from '@/configurations/play/concordat/zones.json'

// Concordat configuration, one file per system
const file = {
  ...generalFile,
  durationMinutes: durationMinutesFile,
  startTroopsRange: startTroopsRangeFile,
  protectionMinutes: protectionMinutesFile,
  speeds: speedsFile,
  sizes: sizesFile,
  map: mapFile,
  terrains: terrainsFile,
  sim: simFile,
  front: frontFile,
  powers: powersFile,
  merit: meritFile,
  features: featuresFile,
  tech: techFile,
  zones: zonesFile,
  weapons: weaponsFile,
  air: airFile,
  events: eventsFile,
  victory: victoryFile,
  modes: modesFile,
  teamCount: teamCountFile,
  history: historyFile,
  buildings: buildingsFile,
  navy: navyFile,
  diplomacy: diplomacyFile,
  trade: tradeFile,
  bots: botsFile,
  score: scoreFile,
}

export default file
