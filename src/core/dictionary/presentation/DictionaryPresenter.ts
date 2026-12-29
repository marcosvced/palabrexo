import type { Ref } from 'vue'
import type { GetKeyboardLayoutUseCase } from '~/src/core/dictionary/domain/application/actions/GetKeyboardLayoutUseCase'
import type { GuessWord } from '~/src/core/guess/domain/entities/GuessWord'
import type { DictionarySearchUseCase } from '~/src/core/dictionary/domain/application/actions/DictionarySearchUseCase'
import type { DictionaryDefinition } from '~/src/core/dictionary/domain/entities/DictionaryDefinition'
import { Presenter } from '~/src/core/common/presentation/Presenter'

export class DictionaryPresenter extends Presenter {
  constructor(
    private readonly getKeyboardLayoutUseCase: GetKeyboardLayoutUseCase,
    private readonly searchUseCase: DictionarySearchUseCase,
  ) {
    super()
    this.defineStore('DictionaryPresenter')
  }

  defineStore(key: string): any {
    this.store = defineStore(key, () => {
      const state: Ref<DictionaryDefinition[] | undefined> = ref()

      const getKeyboardLayout = () => {
        return this.getKeyboardLayoutUseCase.execute()
      }

      const search = async (word: GuessWord) => {
        state.value = await this.searchUseCase.execute(word)
      }

      return {
        state,
        getKeyboardLayout,
        search,
      }
    })
  }
}
