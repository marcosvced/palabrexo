import type { AlertKind } from '~/src/core/alert/domain/entities/AlertKind'

export interface AlertModel {
  id: string
  title: string
  body: string[]
  icon?: string
  kind: AlertKind
  elapsed?: number
}

export type NewAlertPayload = Omit<Partial<AlertModel>, 'kind' | 'id'> & Pick<AlertModel, 'id'>

export class Alert implements AlertModel {
  id: string
  body: string[]
  icon?: string
  kind: AlertKind
  title: string
  elapsed: number

  constructor({ id, body, icon, kind, title, elapsed }: AlertModel) {
    this.id = id
    this.body = body
    this.icon = icon
    this.kind = kind
    this.title = title
    this.elapsed = elapsed ?? 5000
  }
}
