'use client'

import { usePagePath } from '@/core/hooks/interaction/layout/usePagePath'
import { useBreadcrumbLabel } from '@/managers/front-end'

export interface BreadcrumbLabelProps {
  label: string
}

/**
 * Names the current page in trail
 * @param {string} label - Record name
 * @return {null}
 */

export const BreadcrumbLabel = ({ label }: BreadcrumbLabelProps) => {
  useBreadcrumbLabel(usePagePath(), label)

  return null
}
