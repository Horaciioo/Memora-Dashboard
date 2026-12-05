'use client'

import { usePathname } from 'next/navigation'

import { pagePath } from '@/core/lib/navigation/tabPath'

/**
 * Current page whatever its tab
 * @return {string} - Path without tab segment
 */

export const usePagePath = (): string => pagePath(usePathname())
