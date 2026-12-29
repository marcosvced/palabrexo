import type { Ref } from 'vue'
import type { Alert, NewAlertPayload } from '~/src/core/alert/domain/entities/AlertModel'
import type { AlertKind } from '~/src/core/alert/domain/entities/AlertKind'
import type { CreateAlertUseCase } from '~/src/core/alert/domain/application/actions/CreateAlertUseCase'
import { Presenter } from '~/src/core/common/presentation/Presenter'

// crypto.randomUUID only exists in secure contexts (https or localhost)
function newAlertId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export class AlertsPresenter extends Presenter {
  constructor(
    private readonly createAlertUseCase: CreateAlertUseCase,
  ) {
    super()
    this.defineStore('AlertsPresenter')
  }

  defineStore(key: string): any {
    this.store = defineStore(key, () => {
      const state: Ref<Alert[]> = ref([])
      const remove = (alert: Alert) => {
        state.value = state.value.filter(({ id }) => id !== alert.id)
      }

      const dispatch = (kind: AlertKind, payload?: Omit<NewAlertPayload, 'id'>) => {
        const alert: Alert = this.createAlertUseCase.execute({ ...payload, kind, id: newAlertId() })
        state.value.push(alert)
        setTimeout(() => remove(alert), alert.elapsed)
      }

      return {
        state,
        dispatch,
        remove,
      }
    })
  }
}
