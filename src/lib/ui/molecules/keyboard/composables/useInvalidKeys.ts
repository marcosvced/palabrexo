import type { ComputedRef } from 'vue'
import { discardedLetters } from '~/src/core/game/domain/entities/GameGuesses'
import type { KeyboardProps } from '~/src/lib/ui/molecules/keyboard/m-keyboard.vue'

export function useInvalidKeys(props: KeyboardProps) {
  const invalidKeys: ComputedRef<string[]> = computed(() => discardedLetters(props.usedGuesses))

  return {
    invalidKeys,
  }
}
