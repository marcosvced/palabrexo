import type { Guess } from '~/src/core/guess/domain/entities/GuessModel'
import type { DataException } from '~/src/core/common/domain/entities/DataException'
import { GuessLetterResult } from '~/src/core/guess/domain/entities/GuessLetterResult'

export type GameGuesses = Guess[]

export enum GameGuessesException {
  USED = 'GameGuessesWordUsedException',
}

export function isWordOnGuessList(word: string, list?: GameGuesses) {
  return (list ?? []).some((guess: Guess) => (word === guess.word))
}

export function discardedLetters(guesses: GameGuesses): string[] {
  const invalid = new Set<string>()
  const found = new Set<string>()
  for (const { word, result } of guesses) {
    [...word].forEach((letter, i) => {
      if (GuessLetterResult.INVALID === Number.parseInt(result?.[i] ?? ''))
        invalid.add(letter)
      else
        found.add(letter)
    })
  }

  return [...invalid].filter(letter => !found.has(letter))
}

export function GameGuessesWordUsedException(word: string): DataException {
  return {
    kind: GameGuessesException.USED,
    error: new Error(`🧐 The word: ${word} has been already used`),
  }
}
