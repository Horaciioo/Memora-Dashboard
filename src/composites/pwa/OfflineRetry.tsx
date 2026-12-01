'use client'

import { Button } from '@/components/elements/actions/Button'
import { LIFECYCLE_COPY } from '@/declarations/pwa/copy'

/**
 * Failed network page reload
 * @return {JSX.Element}
 */

export const OfflineRetry = () => (
  <Button variant="primary" icon="refresh" onClick={() => window.location.reload()}>
    {LIFECYCLE_COPY.offlineRetry}
  </Button>
)
