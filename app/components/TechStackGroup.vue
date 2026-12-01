<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    items: string[]
    compact?: boolean
    showDot?: boolean
    proximityRadius?: number
    gapClass?: string
  }>(),
  {
    compact: false,
    showDot: true,
    proximityRadius: 22,
    gapClass: 'gap-2.5',
  }
)

const containerRef = ref<HTMLElement | null>(null)
const activeLabel = ref<string | null>(null)
const nearLabel = ref<string | null>(null)
const pinnedByTap = ref(false)
let lastTouchTimestamp = 0

const isRecentTouch = () => Date.now() - lastTouchTimestamp < 650

const distanceToRect = (x: number, y: number, rect: DOMRect) => {
  const dx = Math.max(rect.left - x, 0, x - rect.right)
  const dy = Math.max(rect.top - y, 0, y - rect.bottom)
  return Math.hypot(dx, dy)
}

const handleTouchStart = () => {
  lastTouchTimestamp = Date.now()
}

const handleMouseMove = (e: MouseEvent) => {
  if (!containerRef.value || isRecentTouch()) return
  const pills = containerRef.value.querySelectorAll<HTMLElement>('[data-tech-pill]')
  let closestLabel: string | null = null
  let minDistance = Infinity

  pills.forEach((pill) => {
    const label = pill.dataset.techPill
    if (!label) return
    const dist = distanceToRect(e.clientX, e.clientY, pill.getBoundingClientRect())
    if (dist < minDistance) {
      minDistance = dist
      closestLabel = label
    }
  })

  if (closestLabel && minDistance <= props.proximityRadius) {
    pinnedByTap.value = false
    activeLabel.value = closestLabel
    nearLabel.value = closestLabel
  } else if (!pinnedByTap.value) {
    if (closestLabel && minDistance <= props.proximityRadius + 18) {
      nearLabel.value = closestLabel
    } else {
      nearLabel.value = null
    }
    activeLabel.value = null
  }
}

const handleMouseLeave = () => {
  nearLabel.value = null
  if (!pinnedByTap.value) {
    activeLabel.value = null
  }
}

const handleActivate = (label: string) => {
  if (isRecentTouch()) return
  activeLabel.value = label
  nearLabel.value = label
}

const handleDeactivate = (label: string) => {
  if (!pinnedByTap.value && activeLabel.value === label) {
    activeLabel.value = null
  }
}

const handleToggle = (label: string) => {
  if (activeLabel.value === label && pinnedByTap.value) {
    pinnedByTap.value = false
    activeLabel.value = null
  } else {
    pinnedByTap.value = true
    activeLabel.value = label
  }
}

const handleDocumentClick = (e: MouseEvent) => {
  if (!containerRef.value) return
  if (!containerRef.value.contains(e.target as Node)) {
    pinnedByTap.value = false
    activeLabel.value = null
    nearLabel.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
})
</script>

<template>
  <div
    ref="containerRef"
    class="relative -m-3 p-3 flex flex-wrap items-center"
    :class="gapClass"
    @touchstart.passive="handleTouchStart"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <TechBadge
      v-for="item in items"
      :key="item"
      :label="item"
      :compact="compact"
      :show-dot="showDot"
      :active="activeLabel === item"
      :near="nearLabel === item"
      @activate="handleActivate"
      @deactivate="handleDeactivate"
      @toggle="handleToggle"
    />
  </div>
</template>
