'use client'

import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'

import { Button } from '@/components/elements/actions/Button'
import { Avatar } from '@/components/elements/display/avatars/Avatar'
import { WaveText } from '@/components/elements/display/text/WaveText'
import { BrainMark } from '@/components/elements/display/marks/BrainMark'
import { MemoraTyping } from '@/composites/search/assistant/chat/MemoraTyping'
import { AssistantAnswers } from '@/composites/search/assistant/answers/AssistantAnswers'
import { MemoraTurn } from '@/composites/search/assistant/chat/MemoraTurn'
import { RecapSlide } from '@/composites/recap/RecapSlide'
import { PeopleGroups } from '@/composites/search/assistant/answers/PeopleGroups'
import { WrittenList } from '@/composites/search/assistant/answers/WrittenList'
import { SlotList } from '@/composites/search/assistant/answers/SlotList'
import type { AssistantChat } from '@/core/hooks/data/system/useAssistantChat'
import { useReached } from '@/core/hooks/interaction/scenes/useReached'
import { useRecapGuide } from '@/core/store/recapGuide'
import { ASSISTANT_COPY } from '@/declarations/assistant/copy'
import { RECAP_SCENARIO_COPY } from '@/declarations/assistant/scenarios/recap'
import { ICONS } from '@/declarations/ui/glyphs/icons'
import { ASSISTANT_STYLES } from '@/declarations/ui/variants'
import { cn } from '@/utils/classnames'

export interface AssistantThreadProps {
  chat: AssistantChat
  onSuggestion: (text: string) => void
  // Archived talks take no reply
  isClosed?: boolean
  // Line before the conversation
  opening?: ReactNode
}

/**
 * Conversation with Memora
 * @param {AssistantChat} chat - Conversation state
 * @param {(text: string) => void} onSuggestion - Sends an example
 * @param {ReactNode} [opening] - First line
 * @param {boolean} [isClosed] - No reply offered
 * @return {JSX.Element}
 */

export const AssistantThread = ({
  chat,
  onSuggestion,
  opening,
  isClosed = false,
}: AssistantThreadProps) => {
  const LinkGlyph = ICONS.forward
  const { status } = chat.scenario
  // Replies wait for the last word
  const isWritten = useReached(chat.writtenAt)
  // Conversations the member reopened
  const [reopened, setReopened] = useState<number[]>([])
  const heads = chat.turns.flatMap((turn, index) => (turn.topic ? [index] : []))
  const headOf = (index: number) => heads.filter((head) => head <= index).at(-1) ?? -1
  const isFolded = (index: number) => {
    const head = headOf(index)

    return head >= 0 && head < (heads.at(-1) ?? -1) && !reopened.includes(head)
  }

  return (
    <div className={ASSISTANT_STYLES.thread} role="log" aria-live="polite">
      {opening}
      {chat.turns.map((turn, index) =>
        turn.topic ? (
          <button
            key={turn.id}
            type="button"
            aria-expanded={!isFolded(index)}
            onClick={() =>
              setReopened((list) =>
                list.includes(index) ? list.filter((head) => head !== index) : [...list, index]
              )
            }
            className={ASSISTANT_STYLES.topic}
          >
            <LinkGlyph
              className={cn(
                ASSISTANT_STYLES.topicGlyph,
                !isFolded(index) && ASSISTANT_STYLES.topicGlyphOpen
              )}
              aria-hidden="true"
            />
            {turn.topic}
          </button>
        ) : isFolded(index) ? null : turn.from === 'me' ? (
          <p key={turn.id} className={ASSISTANT_STYLES.mine}>
            {turn.text}
          </p>
        ) : (
          <Fragment key={turn.id}>
            <MemoraTurn
              text={turn.text}
              startAt={turn.startAt}
              isPast={turn.isPast}
              isFollow={chat.turns[index - 1]?.from === 'memora' && !chat.turns[index - 1]?.topic}
            >
              {turn.proposal && <SlotList slots={turn.proposal.slots} />}
              {turn.recap && <RecapSlide chapter={turn.recap} onNavigate={() => undefined} />}
              {turn.items && <WrittenList items={turn.items} />}
              {turn.groups && <PeopleGroups groups={turn.groups} />}
              {turn.card && (
                <div className={ASSISTANT_STYLES.card}>
                  <Avatar name={turn.card.name} src={turn.card.avatarUrl} size="lg" />
                  <div className="flex min-w-0 flex-col">
                    <span className={ASSISTANT_STYLES.cardName}>{turn.card.name}</span>
                    <span className={ASSISTANT_STYLES.cardId}>{turn.card.id}</span>
                  </div>
                </div>
              )}
              {turn.link && (
                <button
                  type="button"
                  onClick={() => chat.open(turn.link?.href ?? '')}
                  className={ASSISTANT_STYLES.link}
                >
                  <span className="min-w-0 truncate">{turn.link.label}</span>
                  <LinkGlyph className={ASSISTANT_STYLES.linkGlyph} aria-hidden="true" />
                </button>
              )}
              {index === chat.turns.length - 1 && turn.proposal?.suggestions.length ? (
                <div className={ASSISTANT_STYLES.suggestions}>
                  {turn.proposal.suggestions.map((suggestion) => (
                    <Button
                      className={ASSISTANT_STYLES.reply}
                      key={suggestion}
                      variant="primary"
                      onClick={() => onSuggestion(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              ) : null}
            </MemoraTurn>
          </Fragment>
        )
      )}
      {status === 'typing' && <MemoraTyping />}
      {chat.isBusy || status === 'thinking' || chat.scenario.preparing ? (
        <p className={ASSISTANT_STYLES.thinking} role="status">
          <BrainMark className={ASSISTANT_STYLES.avatarMark} />
          {chat.scenario.preparing ?? ASSISTANT_COPY.thinking}
        </p>
      ) : (
        isWritten && !isClosed && <AssistantAnswers chat={chat} />
      )}
    </div>
  )
}
