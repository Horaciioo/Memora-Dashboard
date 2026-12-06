import type { ReactNode } from 'react'

import { Section } from '@/components/structures/page/Section'

export interface SettingsGroupProps {
  title: string
  children: ReactNode
}

/**
 * Titled category of a settings tab
 * @param {string} title - Category name
 * @param {ReactNode} children - Settings of the category
 * @return {JSX.Element}
 */

export const SettingsGroup = ({ title, children }: SettingsGroupProps) => {
  return (
    <Section title={title} padded>
      {children}
    </Section>
  )
}
