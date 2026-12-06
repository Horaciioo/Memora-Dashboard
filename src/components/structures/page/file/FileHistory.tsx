'use client'

import type { ReactNode } from 'react'

import { HistoryPanel } from '@/components/structures/page/file/HistoryPanel'
import { PageOptions } from '@/components/structures/page/header/PageOptions'
import { PAGE_OPTIONS_COPY } from '@/declarations/ui/copy'

export interface FileHistoryProps {
  label: string
  open: boolean
  onOpen: () => void
  onClose: () => void
  children: ReactNode
}

/**
 * History behind the page options
 * @param {FileHistoryProps} props - Label & panel
 * @return {JSX.Element}
 */

export const FileHistory = ({ label, open, onOpen, onClose, children }: FileHistoryProps) => (
  <>
    <PageOptions
      title={PAGE_OPTIONS_COPY.actionsTitle}
      options={[{ id: 'history', label, icon: 'history', onSelect: onOpen }]}
    />
    <HistoryPanel title={label} open={open} onClose={onClose}>
      {children}
    </HistoryPanel>
  </>
)
