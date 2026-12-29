type Hydratable = new (props: Record<string, unknown>) => object

const modules = import.meta.glob<Record<string, unknown>>('~/src/core/**/domain/entities/*.ts', { eager: true })

function isClass(value: unknown): value is Hydratable {
  return typeof value === 'function' && /^class[\s{]/.test(Function.prototype.toString.call(value))
}

const entities = new Map<string, Hydratable>()
for (const exports of Object.values(modules)) {
  for (const [name, value] of Object.entries(exports)) {
    if (!isClass(value))
      continue
    if (entities.has(name))
      throw new Error(`Duplicated domain export: ${name}`)
    entities.set(name, value)
  }
}

function toPrimitives(entity: object) {
  return Object.fromEntries(Object.entries(entity).filter(([, value]) => typeof value !== 'function'))
}

export default definePayloadPlugin(() => {
  for (const [key, Entity] of entities) {
    definePayloadReducer(key, data => data instanceof Entity && toPrimitives(data))
    definePayloadReviver(key, data => new Entity(data))
  }
})
