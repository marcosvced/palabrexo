import { AlertsPresenter } from '~/src/core/alert/presentation/AlertsPresenter'
import { CreateAlertUseCase } from '~/src/core/alert/domain/application/actions/CreateAlertUseCase'

export function useAlertsPresenter() {
  const presenter = new AlertsPresenter(new CreateAlertUseCase())
  return presenter.store
}
