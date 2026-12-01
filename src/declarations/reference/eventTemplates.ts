import academyInterviewPanel from '@/configurations/reference/eventTemplates/academy/interview/panel.json'
import academyInterviewReferent from '@/configurations/reference/eventTemplates/academy/interview/referent.json'
import academyReviewFinal from '@/configurations/reference/eventTemplates/academy/review/final.json'
import academyReviewFirst from '@/configurations/reference/eventTemplates/academy/review/first.json'
import academyZone from '@/configurations/reference/eventTemplates/academy/zone.json'
import livesTwitch from '@/configurations/reference/eventTemplates/lives/twitch.json'
import livesYoutube from '@/configurations/reference/eventTemplates/lives/youtube.json'
import meetingsAdministration from '@/configurations/reference/eventTemplates/meetings/administration.json'
import meetingsAnnualReviews from '@/configurations/reference/eventTemplates/meetings/annualReviews.json'
import meetingsDiscordTeam from '@/configurations/reference/eventTemplates/meetings/discordTeam.json'
import meetingsLivesTeam from '@/configurations/reference/eventTemplates/meetings/livesTeam.json'
import meetingsMarsha from '@/configurations/reference/eventTemplates/meetings/marsha.json'
import recruitmentZone from '@/configurations/reference/eventTemplates/recruitment/zone.json'
import technicalDiscordMaintenance from '@/configurations/reference/eventTemplates/technical/discordMaintenance.json'

/**
 * Shipped event templates, in listing order
 * @type {readonly unknown[]}
 */

export const EVENT_TEMPLATE_FILES: readonly unknown[] = [
  livesYoutube,
  livesTwitch,
  meetingsLivesTeam,
  meetingsDiscordTeam,
  meetingsMarsha,
  meetingsAdministration,
  meetingsAnnualReviews,
  recruitmentZone,
  academyZone,
  technicalDiscordMaintenance,
  academyInterviewReferent,
  academyInterviewPanel,
  academyReviewFirst,
  academyReviewFinal,
]
