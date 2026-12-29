import type { Command } from '~/src/core/common/domain/Command'
import { Alert, type NewAlertPayload } from '~/src/core/alert/domain/entities/AlertModel'
import { AlertKind } from '~/src/core/alert/domain/entities/AlertKind'

const ALERT_DEFAULTS: Record<AlertKind, { title: string, body: string[], icon: string }> = {
  [AlertKind.INFO]: { title: 'Info title', body: ['Info body'], icon: 'InfoIcon' },
  [AlertKind.SUCCESS]: { title: 'Success title', body: ['Success body'], icon: 'SuccessIcon' },
  [AlertKind.ERROR]: { title: 'Error title', body: ['Error body'], icon: 'ErrorIcon' },
  [AlertKind.WARNING]: { title: 'Warning title', body: ['Warning body'], icon: 'WarningIcon' },
}

export class CreateAlertUseCase implements Command {
  execute(payload: NewAlertPayload & { kind: AlertKind }): Alert {
    const defaults = ALERT_DEFAULTS[payload.kind] ?? ALERT_DEFAULTS[AlertKind.INFO]
    const {
      id,
      kind,
      body = defaults.body,
      title = defaults.title,
      icon = defaults.icon,
      elapsed,
    } = payload

    return new Alert({ id, kind, body, title, icon, elapsed })
  }
}
