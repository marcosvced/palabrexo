import { GetKeyboardLayoutUseCase } from '~/src/core/dictionary/domain/application/actions/GetKeyboardLayoutUseCase'
import { DictionaryPresenter } from '~/src/core/dictionary/presentation/DictionaryPresenter'
import { Dictionary } from '~/src/core/dictionary/domain/entities/Dictionary'
import { DictionarySearchUseCase } from '~/src/core/dictionary/domain/application/actions/DictionarySearchUseCase'
import {
  DictionaryRepositoryImpl,
} from '~/src/core/dictionary/infrastructure/repositories/DictionaryRepositoryImpl'
import type { DictionaryRepository } from '~/src/core/dictionary/domain/ports/DictionaryRepository'
import { ApiClientImpl } from '~/src/core/common/infrastructure/api/ApiClientImpl'
import { DictionaryDefinitionMapper } from '~/src/core/dictionary/infrastructure/mappers/DictionaryDefinitionMapper'

export function useDictionaryPresenter() {
  const { public: { API_BASE_URL } } = useRuntimeConfig()
  const repository: DictionaryRepository = new DictionaryRepositoryImpl(
    new ApiClientImpl(API_BASE_URL),
    new DictionaryDefinitionMapper(),
  )

  const getKeyboardLayoutUseCase = new GetKeyboardLayoutUseCase(new Dictionary({ lang: 'gl' }))
  const searchUseCase = new DictionarySearchUseCase(repository)

  const presenter = new DictionaryPresenter(
    getKeyboardLayoutUseCase,
    searchUseCase,
  )

  return presenter.store
}
