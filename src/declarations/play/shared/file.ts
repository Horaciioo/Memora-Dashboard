import adminFile from '@/configurations/play/play/admin.json'
import friendsFile from '@/configurations/play/play/friends.json'
import generalFile from '@/configurations/play/play/general.json'
import groupFile from '@/configurations/play/play/group.json'
import idleFile from '@/configurations/play/play/idle.json'
import invitesFile from '@/configurations/play/play/invites.json'
import levelsFile from '@/configurations/play/play/levels.json'
import privateGamesFile from '@/configurations/play/play/privateGames.json'
import rewardsFile from '@/configurations/play/play/rewards.json'
import tournamentFile from '@/configurations/play/play/tournament.json'
import xpFile from '@/configurations/play/play/xp.json'

// Play configuration, one file per system
const file = {
  ...generalFile,
  xp: xpFile,
  levels: levelsFile,
  tournament: tournamentFile,
  rewards: rewardsFile,
  group: groupFile,
  friends: friendsFile,
  privateGames: privateGamesFile,
  idle: idleFile,
  invites: invitesFile,
  admin: adminFile,
}

export default file
