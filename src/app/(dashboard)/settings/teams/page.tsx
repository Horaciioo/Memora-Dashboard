import { redirect } from 'next/navigation'
import { ROUTES } from '@/declarations/navigation'

/**
 * Teams live in each creator file
 * @return {never} - Redirect
 */

export default function TeamsPage() {
  redirect(ROUTES.settingsSection('youtubeurs'))
}
