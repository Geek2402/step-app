import type { Lang } from '../types'
import { fr } from './fr'
import { en } from './en'

export const DICT = { fr, en } as const


export type DictType = typeof DICT

/** Renvoie le dictionnaire de traduction pour la langue donnée. */
export function getDict(lang: Lang) {
  return DICT[lang]
}
