import { foldText } from '@/utils/format/text/strings'

// Words asking for absence recap
const RECAP_ASK = /\b(recap|resume|ce que j.?ai (loupe|manque|rate)|pendant mon absence)\b/

/**
 * Typed line asks recap again
 * @param {string} text - Typed line
 * @return {boolean} - The member wants their recap
 */

export const isRecapAsk = (text: string): boolean => RECAP_ASK.test(foldText(text))
