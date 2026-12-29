import { GameStatus } from '~/src/core/game/domain/entities/GameStatus'
import type { Guess } from '~/src/core/guess/domain/entities/GuessModel'
import type { GameGuesses } from '~/src/core/game/domain/entities/GameGuesses'
import { GameGuessesWordUsedException, isWordOnGuessList } from '~/src/core/game/domain/entities/GameGuesses'
import { GameBoard } from '~/src/core/game/domain/entities/GameBoard'
import type { DataException } from '~/src/core/common/domain/entities/DataException'

export enum GameException {
  IS_OVER = 'GameIsOverException',
}

export function GameIsOverException(): DataException {
  return {
    kind: GameException.IS_OVER,
    error: new Error('🏁 The game is already over'),
  }
}

export interface GameModel {
  status?: GameStatus
  attempts?: number
  wordToGuess?: string
  guesses?: Guess[]
}

export class Game implements GameModel {
  attempts: number
  guesses: GameGuesses
  status: GameStatus
  wordToGuess?: string

  constructor({ status, attempts, wordToGuess, guesses }: GameModel) {
    this.status = status ?? GameStatus.IN_PROGRESS
    this.attempts = attempts ?? 0
    this.wordToGuess = wordToGuess
    this.guesses = guesses ?? []
  }

  get isOver() {
    return this.status !== GameStatus.IN_PROGRESS
  }

  ensureGameIsInProgress() {
    if (this.isOver) {
      throw GameIsOverException()
    }
  }

  ensureWordHasNotBeenUsed(word: string) {
    if (isWordOnGuessList(word, this.guesses)) {
      throw GameGuessesWordUsedException(word)
    }
  }

  play(guess: Guess): Game {
    this.ensureGameIsInProgress()
    this.ensureWordHasNotBeenUsed(guess.word)
    const attempts = this.attempts + 1
    let status = GameStatus.IN_PROGRESS
    if (guess.isCorrect())
      status = GameStatus.WON
    else if (GameBoard.ROWS <= attempts)
      status = GameStatus.FINISHED

    return new Game({ ...this, attempts, status, guesses: [...this.guesses, guess] })
  }

  finish(): Game {
    return new Game({ ...this, status: GameStatus.FINISHED })
  }
}
