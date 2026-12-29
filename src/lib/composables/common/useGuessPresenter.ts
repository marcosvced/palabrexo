import { DictionaryRepositoryImpl } from '~/src/core/dictionary/infrastructure/repositories/DictionaryRepositoryImpl'
import { GuessServiceImpl } from '~/src/core/guess/domain/application/services/GuessServiceImpl'
import { PlayGuessUseCase } from '~/src/core/game/domain/application/actions/PlayGuessUseCase'
import { GuessPresenter } from '~/src/core/guess/presentation/GuessPresenter'
import { ApiClientImpl } from '~/src/core/common/infrastructure/api/ApiClientImpl'

export function useGuessPresenter() {
  const { public: { API_BASE_URL } } = useRuntimeConfig()

  const apiClient = new ApiClientImpl(API_BASE_URL)

  const dictionaryRepositoryImpl = new DictionaryRepositoryImpl(apiClient)
  const guessServiceImpl = new GuessServiceImpl(dictionaryRepositoryImpl)

  const presenter = new GuessPresenter(
    new PlayGuessUseCase(guessServiceImpl),
  )

  return presenter.store
}
