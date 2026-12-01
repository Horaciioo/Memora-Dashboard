'use client'

import { usePlayRefresh } from '@/core/hooks/data/play/usePlayRefresh'

/**
 * Play page refresh on change
 * @param {Object} props - Topic
 * @param {string} props.topic - Play topic
 * @return {null}
 */

export const PlaySignal = ({ topic }: { topic: string }) => {
  usePlayRefresh(topic)

  return null
}
