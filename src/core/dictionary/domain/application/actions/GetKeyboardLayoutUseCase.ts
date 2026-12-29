import type { Command } from '~/src/core/common/domain/Command'
import type { Dictionary } from '~/src/core/dictionary/domain/entities/Dictionary'

export interface KeyboardLayout {
  letters: string[]
  lettersPerRow: number
}

export class GetKeyboardLayoutUseCase implements Command {
  constructor(private readonly dictionary: Dictionary) {
  }

  execute(): KeyboardLayout {
    return {
      letters: this.dictionary.alphabet,
      lettersPerRow: this.dictionary.lettersPerRow,
    }
  }
}
