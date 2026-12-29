import type { Command } from '~/src/core/common/domain/Command'
import type { GuessService } from '~/src/core/guess/domain/application/services/GuessService'
import type { GuessWord } from '~/src/core/guess/domain/entities/GuessWord'
import type { Game } from '~/src/core/game/domain/entities/GameModel'
import { Guess } from '~/src/core/guess/domain/entities/GuessModel'

export class PlayGuessUseCase implements Command {
  constructor(private readonly guessService: GuessService) {
  }

  async execute({ game, word }: { game: Game, word: GuessWord }): Promise<Game> {
    game.ensureGameIsInProgress()
    new Guess({ word }).ensureGuessIsValid()
    // Checked before the dictionary lookup to avoid a request for a repeated word.
    game.ensureWordHasNotBeenUsed(word)
    await this.guessService.checkIfWordIsInDictionary(word)
    const result = await this.guessService.validate(game.wordToGuess ?? '', word)

    return game.play(new Guess({ word, result }))
  }
}
