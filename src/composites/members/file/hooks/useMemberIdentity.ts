import { useRouter } from 'next/navigation'
import { useState } from 'react'

import type { MemberFile } from '@/core/hooks/data/people/useMemberFile'
import type { FormValues } from '@/types/content/forms'

/**
 * Identity values & saver
 * @param {FormValues} initial - Values of the file
 * @param {MemberFile} file - File actions
 * @return {{ values: FormValues, save: (patch: FormValues) => Promise<boolean> }} - Values & saver
 */

export const useMemberIdentity = (initial: FormValues, file: MemberFile) => {
  const router = useRouter()
  const [values, setValues] = useState<FormValues>(initial)

  // Every PATCH replaces the whole record
  const save = async (patch: FormValues): Promise<boolean> => {
    const next = { ...values, ...patch }
    const saved = await file.saveIdentity(next)

    if (saved) {
      setValues(next)
      router.refresh()
    }

    return saved
  }

  return { values, save }
}
