import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { Game } from '~/src/core/game/domain/entities/GameModel'
import { UnexpectedException } from '~/src/core/common/domain/entities/DataException'
import type { StartGameUseCase } from '~/src/core/game/domain/application/actions/StartGameUseCase'
import { Presenter } from '~/src/core/common/presentation/Presenter'

export class GamePresenter extends Presenter {
  constructor(
    private readonly startGameUseCase: StartGameUseCase,
  ) {
    super()
    this.defineStore('GamePresenter')
  }

  defineStore(key: string): any {
    this.store = defineStore(key, () => {
      const state: Ref<Game | undefined> = ref()

      const start = async () => {
        try {
          state.value = await this.startGameUseCase.execute()
          this.logger.info('GamePresenter.Start()', { wordToGuess: state.value.wordToGuess })
        }
        catch (e) {
          throw UnexpectedException()
        }
      }

      const restart = async () => {
        state.value = undefined
        await start()
      }

      const update = (game: Game) => {
        state.value = game
      }

      const finish = () => {
        state.value = (state.value ?? new Game({})).finish()
      }

      return {
        state,
        start,
        restart,
        update,
        finish,
      }
    })
  }
}
