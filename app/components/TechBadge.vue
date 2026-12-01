<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { resolveTechInfo } from '~/data/techStack'

const props = withDefaults(
  defineProps<{
    label: string
    active?: boolean
    near?: boolean
    compact?: boolean
    showDot?: boolean
  }>(),
  {
    active: false,
    near: false,
    compact: false,
    showDot: true,
  }
)

const emit = defineEmits<{
  (e: 'activate', label: string): void
  (e: 'deactivate', label: string): void
  (e: 'toggle', label: string): void
}>()

const tech = computed(() => resolveTechInfo(props.label))
const badgeRef = ref<HTMLElement | null>(null)
const horizontalAlign = ref<'center' | 'left' | 'right'>('center')
const verticalAlign = ref<'top' | 'bottom'>('top')

const updatePopupPosition = () => {
  if (!badgeRef.value || typeof window === 'undefined') return
  const rect = badgeRef.value.getBoundingClientRect()
  const popupHalfWidth = 128 // ~w-64 / 2
  const padding = 16

  if (rect.left + rect.width / 2 - popupHalfWidth < padding) {
    horizontalAlign.value = 'left'
  } else if (rect.left + rect.width / 2 + popupHalfWidth > window.innerWidth - padding) {
    horizontalAlign.value = 'right'
  } else {
    horizontalAlign.value = 'center'
  }

  // Flip below if too close to top of viewport (e.g., under fixed floating header)
  verticalAlign.value = rect.top < 190 ? 'bottom' : 'top'
}

watch(
  () => props.active,
  async (val) => {
    if (val) {
      await nextTick()
      updatePopupPosition()
    }
  }
)

const popupHorizontalClasses = computed(() => {
  if (horizontalAlign.value === 'left') return 'left-0'
  if (horizontalAlign.value === 'right') return 'right-0'
  return 'left-1/2 -translate-x-1/2'
})

const arrowHorizontalClasses = computed(() => {
  if (horizontalAlign.value === 'left') return 'left-5'
  if (horizontalAlign.value === 'right') return 'right-5'
  return 'left-1/2 -translate-x-1/2'
})
</script>

<template>
  <div
    ref="badgeRef"
    :data-tech-pill="label"
    class="relative inline-flex"
  >
    <button
      type="button"
      class="group relative inline-flex items-center gap-2 rounded-full transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/60 select-none"
      :class="[
        compact ? 'px-3 py-1 text-xs font-medium' : 'px-3.5 py-2 text-[13px] sm:text-sm font-medium',
        active
          ? 'ios-glass-strong text-theme-main -translate-y-0.5 scale-[1.03] shadow-glass-pill ring-1 ring-white'
          : near
            ? 'ios-glass text-theme-main -translate-y-[1px] ring-1 ring-white/80'
            : 'ios-glass-subtle text-theme-main/90 hover:ios-glass hover:text-theme-main'
      ]"
      :aria-expanded="active"
      @mouseenter="emit('activate', label)"
      @focus="emit('activate', label)"
      @blur="emit('deactivate', label)"
      @click.stop="emit('toggle', label)"
    >
      <span
        v-if="showDot"
        class="inline-block rounded-full transition-transform duration-300 shrink-0"
        :class="[
          compact ? 'w-1.5 h-1.5' : 'w-2 h-2',
          active ? 'scale-125' : ''
        ]"
        :style="{ backgroundColor: tech.color }"
      />
      <span>{{ tech.name }}</span>
    </button>

    <!-- Mini Glass Popup -->
    <Transition
      enter-active-class="transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
      enter-from-class="opacity-0 scale-95 translate-y-1.5"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 translate-y-1"
    >
      <div
        v-if="active"
        role="tooltip"
        class="pointer-events-none absolute z-50 w-60 sm:w-64 rounded-2xl ios-glass-strong p-3.5 text-left shadow-glass-lg"
        :class="[
          popupHorizontalClasses,
          verticalAlign === 'top' ? 'bottom-full mb-2.5' : 'top-full mt-2.5'
        ]"
      >
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-2 min-w-0">
            <span
              class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white shadow-sm"
              :style="{ backgroundColor: tech.color }"
            >
              {{ tech.shortCode }}
            </span>
            <span class="font-heading text-xs sm:text-[13px] font-bold text-theme-main truncate">
              {{ tech.name }}
            </span>
          </div>
          <span class="shrink-0 rounded-full bg-black/[0.05] px-2 py-0.5 text-[10px] font-semibold text-theme-muted">
            {{ tech.category }}
          </span>
        </div>

        <p class="text-[11.5px] sm:text-xs leading-relaxed text-theme-muted">
          {{ tech.description }}
        </p>

        <!-- Caret arrow -->
        <span
          class="absolute h-2.5 w-2.5 rotate-45 bg-white/85 border-white/95"
          :class="[
            arrowHorizontalClasses,
            verticalAlign === 'top'
              ? '-bottom-1.5 border-r border-b'
              : '-top-1.5 border-l border-t'
          ]"
        />
      </div>
    </Transition>
  </div>
</template>
