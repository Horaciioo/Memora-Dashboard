'use client'

import { Button } from '@/components/elements/actions/Button'
import { ScenarioHours } from '@/composites/search/assistant/scenario/ScenarioHours'
import { ScenarioPercent } from '@/composites/search/assistant/scenario/ScenarioPercent'
import { ScenarioChecklist } from '@/composites/search/assistant/scenario/ScenarioChecklist'
import { ScenarioMulti } from '@/composites/search/assistant/scenario/ScenarioMulti'
import { ScenarioSearch } from '@/composites/search/assistant/scenario/ScenarioSearch'
import { ScenarioPeriod } from '@/composites/search/assistant/scenario/ScenarioPeriod'
import { replyTone } from '@/core/lib/assistant/replyTone'
import type { AssistantChat } from '@/core/hooks/data/system/useAssistantChat'
import { ASSISTANT_COPY } from '@/declarations/assistant/copy'
import { REPLY_VARIANTS } from '@/declarations/assistant/replyTones'
import { ASSISTANT_STYLES } from '@/declarations/ui/variants'

export interface AssistantAnswersProps {
  chat: AssistantChat
}

/**
 * Ways to answer Memora
 * @param {AssistantChat} chat - Conversation state
 * @return {JSX.Element | null}
 */

export const AssistantAnswers = ({ chat }: AssistantAnswersProps) => {
  const { current } = chat
  const { ask } = chat.scenario

  // Guided talk waits for own answer
  if (ask?.kind === 'period') {
    return (
      <ScenarioPeriod
        booked={ask.booked}
        focus={ask.focus}
        onPick={(value, label) => chat.scenario.answer({ value, label })}
      />
    )
  }

  if (ask?.kind === 'hours') {
    return (
      <ScenarioHours
        from={ask.from}
        to={ask.to}
        onPick={(value, label) => chat.scenario.answer({ value, label })}
      />
    )
  }

  if (ask?.kind === 'percent') {
    return (
      <ScenarioPercent
        value={ask.value}
        max={ask.max}
        onPick={(percent) =>
          chat.scenario.answer({ value: String(percent), label: `${percent} %` })
        }
      />
    )
  }

  if (ask?.kind === 'multi') {
    return (
      <ScenarioMulti
        choices={ask.choices}
        onPick={(value, label) => chat.scenario.answer({ value, label })}
      />
    )
  }

  if (ask?.kind === 'checklist') {
    return (
      <ScenarioChecklist
        choices={ask.choices}
        allLabel={ask.allLabel}
        goLabel={ask.goLabel}
        onPick={(value, label) => chat.scenario.answer({ value, label })}
      />
    )
  }

  if (ask?.kind === 'search') {
    return (
      <ScenarioSearch
        placeholder={ask.placeholder}
        onSearch={(text) => chat.scenario.answer({ value: text, label: text })}
      />
    )
  }

  if (ask?.kind === 'choices') {
    return (
      <div className={ASSISTANT_STYLES.answers} role="group">
        {ask.choices.map((choice) => (
          <Button
            className={ASSISTANT_STYLES.reply}
            key={choice.value}
            variant={REPLY_VARIANTS[replyTone(choice)]}
            onClick={() => chat.scenario.answer({ value: choice.value, label: choice.label })}
          >
            {choice.label}
            {choice.hint && <span className={ASSISTANT_STYLES.choiceHint}>{choice.hint}</span>}
          </Button>
        ))}
      </div>
    )
  }

  // Last gesture taken back briefly
  if (chat.canUndo) {
    return (
      <div className={ASSISTANT_STYLES.answers} role="group">
        <Button className={ASSISTANT_STYLES.reply} variant="ghost" onClick={chat.undo}>
          {ASSISTANT_COPY.undo}
        </Button>
      </div>
    )
  }

  if (!current) return null

  // Pick one of the offered answers
  if (current.question?.kind === 'choice' && current.question.choices.length > 0) {
    return (
      <div className={ASSISTANT_STYLES.answers} role="group" aria-label={current.question.label}>
        {current.question.choices.map((choice) => (
          <Button
            className={ASSISTANT_STYLES.reply}
            key={choice.value}
            variant="primary"
            onClick={() => chat.answer(choice.value, choice.label)}
          >
            {choice.label}
            {choice.hint && <span className={ASSISTANT_STYLES.choiceHint}>{choice.hint}</span>}
          </Button>
        ))}
      </div>
    )
  }

  if (!current.confirm) return null

  return (
    <div className={ASSISTANT_STYLES.answers}>
      <Button
        className={ASSISTANT_STYLES.reply}
        variant={
          current.action?.kind === 'act' && current.action.risk === 'strong' ? 'danger' : 'success'
        }
        autoFocus
        disabled={chat.isBusy}
        onClick={chat.confirm}
      >
        {current.action?.kind === 'act' && current.action.risk === 'strong' && !current.action.sure
          ? ASSISTANT_COPY.confirmSure
          : current.action?.kind === 'act'
            ? current.action.confirmLabel
            : ASSISTANT_COPY.answer}
      </Button>
      <Button className={ASSISTANT_STYLES.reply} variant="ghost" onClick={chat.reset}>
        {ASSISTANT_COPY.cancel}
      </Button>
    </div>
  )
}
