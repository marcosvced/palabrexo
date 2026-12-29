import type { GuessWord } from '~/src/core/guess/domain/entities/GuessWord'
import {
  GuessWordIsNotDefinedException,
  GuessWordIsNotValidException,
  WORD_LENGTH,
  isGuessWordValid,
} from '~/src/core/guess/domain/entities/GuessWord'
import { GuessLetterResult } from '~/src/core/guess/domain/entities/GuessLetterResult'

export interface GuessModel {
  result?: string
  word?: GuessWord
}

export class Guess implements GuessModel {
  result?: string
  word: GuessWord

  constructor({ result, word }: GuessModel) {
    this.result = result
    this.word = word ?? ''
  }

  ensureGuessIsValid() {
    if (!this.word) {
      throw GuessWordIsNotDefinedException()
    }

    if (!isGuessWordValid(this.word)) {
      throw GuessWordIsNotValidException(this.word)
    }
  }

  isCorrect() {
    return this.result === String(GuessLetterResult.VALID).repeat(WORD_LENGTH)
  }
}
