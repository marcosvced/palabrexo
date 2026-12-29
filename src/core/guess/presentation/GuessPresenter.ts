import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { useGamePresenter } from '~/src/lib/composables/common/useGamePresenter'
import { Guess } from '~/src/core/guess/domain/entities/GuessModel'
import type { DataException, HandlerException } from '~/src/core/common/domain/entities/DataException'
import type { PlayGuessUseCase } from '~/src/core/game/domain/application/actions/PlayGuessUseCase'
import { GuessWordException, WORD_LENGTH } from '~/src/core/guess/domain/entities/GuessWord'
import { normalizeWord } from '~/src/core/common/helpers/normalizeWord'
import { useAlertsPresenter } from '~/src/lib/composables/common/useAlertsPresenter'
import { AlertKind } from '~/src/core/alert/domain/entities/AlertKind'
import { Presenter } from '~/src/core/common/presentation/Presenter'
import { GameGuessesException } from '~/src/core/game/domain/entities/GameGuesses'
import { GameException } from '~/src/core/game/domain/entities/GameModel'

export class GuessPresenter extends Presenter implements HandlerException {
  constructor(
    private readonly playGuessUseCase: PlayGuessUseCase,
  ) {
    super()
    this.defineStore('GuessPresenter')
  }

  defineStore(key: string): any {
    this.store = defineStore(key, () => {
      const gamePresenter = useGamePresenter()
      const { state: game } = storeToRefs(gamePresenter)

      const state: Ref<Guess | undefined> = ref()
      let submitting = false

      const submit = async () => {
        if (!state.value || !game.value || game.value.isOver || submitting) {
          return
        }

        const currentGame = game.value
        submitting = true
        this.logger.info('GuessPresenter.Submit()', { word: state.value?.word })

        try {
          const updated = await this.playGuessUseCase.execute({ game: currentGame, word: state.value.word })
          // Drop the result if the game changed (restart/finish) while the guess was in flight.
          if (game.value === currentGame)
            gamePresenter.update(updated)
          state.value = undefined
        }
        catch (e) {
          await this.handlerException(e as DataException, state.value?.word)
        }
        finally {
          submitting = false
        }
      }

      const setWord = (word: string) => {
        state.value = new Guess({
          word: normalizeWord(word),
        })
      }

      return {
        state,
        submit,
        setWord,
      }
    })
  }

  async handlerException(exception: DataException, word?: string): Promise<void> {
    if (exception.kind === GameException.IS_OVER)
      return

    const alertsPresenter = useAlertsPresenter()
    let title = ''
    let body = []
    switch (exception.kind) {
      case GuessWordException.DOESNT_EXIST:
        title = 'A palabra non existe'
        body = [
                    `${word?.toUpperCase()} non existe na RAG.`,
                    'Recorda que os plurais non son palabas válidas.',
        ]
        break
      case GameGuessesException.USED:
        title = 'Palabra repetida'
        body = [
                    `Xa intentaches a palabra ${word?.toUpperCase()}.`,
                    'Debes introducir unha palabra distinta.',
        ]
        break
      case GuessWordException.INVALID:
        title = 'O tamaño da palabra non é válido'
        body = [`A palabra introducida debe ter ${WORD_LENGTH} letras.`]
        break
      default:
        body = [exception.error.message]
        this.logger.error(exception.error, { word })
    }

    await alertsPresenter.dispatch(AlertKind.ERROR, { title, body })
  }
}
