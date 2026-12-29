import type { Alert, AlertModel } from '~/src/core/alert/domain/entities/AlertModel'

export interface AlertService {
  create: (payload: AlertModel) => Alert
}
