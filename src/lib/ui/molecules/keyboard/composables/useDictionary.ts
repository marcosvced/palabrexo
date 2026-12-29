import { useDictionaryPresenter } from '~/src/lib/composables/common/useDictionaryPresenter'

export function useDictionary() {
  const dictionaryPresenter = useDictionaryPresenter()
  const { letters, lettersPerRow: letterPerRow } = dictionaryPresenter.getKeyboardLayout()

  return {
    letters,
    letterPerRow,
  }
}
