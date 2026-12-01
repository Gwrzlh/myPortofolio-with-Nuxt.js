<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'

interface NavItem {
  id: string
  label: string
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Keahlian' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'projects', label: 'Proyek' },
  { id: 'contact', label: 'Kontak' },
]

const isScrolled = ref(false)
const activeSection = ref('home')
const hoveredId = ref<string | null>(null)

// Desktop track refs & sliding glass pill state
const desktopTrackRef = ref<HTMLElement | null>(null)
const desktopItemRefs = ref<Record<string, HTMLElement | null>>({})
const pillX = ref(0)
const pillWidth = ref(0)
const pillReady = ref(false)

// Mobile track refs & sliding glass pill state
const mobileTrackRef = ref<HTMLElement | null>(null)
const mobileItemRefs = ref<Record<string, HTMLElement | null>>({})
const mobilePillX = ref(0)
const mobilePillWidth = ref(0)
const mobilePillReady = ref(false)

// Drag-to-slide state (works on mouse & Android touch pointer)
const isDragging = ref(false)
const dragMode = ref<'desktop' | 'mobile' | null>(null)
const dragStartClientX = ref(0)
const dragStartPillX = ref(0)
const dragMoved = ref(false)
const dragPreviewId = ref<string | null>(null)
let isProgrammaticScroll = false
let scrollLockTimer: ReturnType<typeof setTimeout> | null = null

const setDesktopItemRef = (id: string, el: unknown) => {
  desktopItemRefs.value[id] = el as HTMLElement | null
}

const setMobileItemRef = (id: string, el: unknown) => {
  mobileItemRefs.value[id] = el as HTMLElement | null
}

const measurePillForTarget = (
  targetId: string,
  trackEl: HTMLElement | null,
  itemMap: Record<string, HTMLElement | null>,
  setX: (v: number) => void,
  setW: (v: number) => void,
  setReady: (v: boolean) => void
) => {
  const el = itemMap[targetId]
  if (!trackEl || !el) return
  setX(el.offsetLeft)
  setW(el.offsetWidth)
  setReady(true)
}

const syncPills = (targetId = dragPreviewId.value || hoveredId.value || activeSection.value) => {
  if (!isDragging.value) {
    measurePillForTarget(
      targetId,
      desktopTrackRef.value,
      desktopItemRefs.value,
      (v) => (pillX.value = v),
      (v) => (pillWidth.value = v),
      (v) => (pillReady.value = v)
    )
    measurePillForTarget(
      activeSection.value,
      mobileTrackRef.value,
      mobileItemRefs.value,
      (v) => (mobilePillX.value = v),
      (v) => (mobilePillWidth.value = v),
      (v) => (mobilePillReady.value = v)
    )
  }
}

const scrollToSection = (id: string) => {
  activeSection.value = id
  const targetEl = document.getElementById(id)
  if (!targetEl) return

  isProgrammaticScroll = true
  if (scrollLockTimer) clearTimeout(scrollLockTimer)
  scrollLockTimer = setTimeout(() => {
    isProgrammaticScroll = false
  }, 750)

  targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const mobileEl = mobileItemRefs.value[id]
  if (mobileEl && mobileTrackRef.value) {
    mobileEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }
}

const findClosestTabByCenter = (
  centerX: number,
  itemMap: Record<string, HTMLElement | null>
): string | null => {
  let closestId: string | null = null
  let minDiff = Infinity
  for (const item of navItems) {
    const el = itemMap[item.id]
    if (!el) continue
    const elCenter = el.offsetLeft + el.offsetWidth / 2
    const diff = Math.abs(centerX - elCenter)
    if (diff < minDiff) {
      minDiff = diff
      closestId = item.id
    }
  }
  return closestId
}

const handleTrackPointerDown = (e: PointerEvent, mode: 'desktop' | 'mobile') => {
  const track = mode === 'desktop' ? desktopTrackRef.value : mobileTrackRef.value
  if (!track) return
  if (e.pointerType === 'mouse' && e.button !== 0) return

  dragMode.value = mode
  isDragging.value = true
  dragMoved.value = false
  dragStartClientX.value = e.clientX
  dragStartPillX.value = mode === 'desktop' ? pillX.value : mobilePillX.value
  dragPreviewId.value = activeSection.value

  try {
    track.setPointerCapture(e.pointerId)
  } catch {
    // Some Android WebViews ignore setPointerCapture on non-primary targets
  }
}

const handleTrackPointerMove = (e: PointerEvent, mode: 'desktop' | 'mobile') => {
  if (!isDragging.value || dragMode.value !== mode) return
  const track = mode === 'desktop' ? desktopTrackRef.value : mobileTrackRef.value
  const itemMap = mode === 'desktop' ? desktopItemRefs.value : mobileItemRefs.value
  if (!track) return

  const deltaX = e.clientX - dragStartClientX.value
  if (Math.abs(deltaX) > 4) {
    dragMoved.value = true
  }

  const firstEl = itemMap[navItems[0]!.id]
  const lastEl = itemMap[navItems[navItems.length - 1]!.id]
  if (!firstEl || !lastEl) return

  const currentWidth = mode === 'desktop' ? pillWidth.value : mobilePillWidth.value
  const minX = firstEl.offsetLeft
  const maxX = lastEl.offsetLeft + lastEl.offsetWidth - currentWidth
  const nextX = Math.min(Math.max(dragStartPillX.value + deltaX, minX), maxX)

  if (mode === 'desktop') {
    pillX.value = nextX
  } else {
    mobilePillX.value = nextX
  }

  const closest = findClosestTabByCenter(nextX + currentWidth / 2, itemMap)
  if (closest) {
    dragPreviewId.value = closest
    const targetEl = itemMap[closest]
    if (targetEl) {
      if (mode === 'desktop') pillWidth.value = targetEl.offsetWidth
      else mobilePillWidth.value = targetEl.offsetWidth
    }
  }
}

const handleTrackPointerUp = (e: PointerEvent, mode: 'desktop' | 'mobile') => {
  if (!isDragging.value || dragMode.value !== mode) return
  const track = mode === 'desktop' ? desktopTrackRef.value : mobileTrackRef.value
  const targetId = dragPreviewId.value

  const wasDragged = dragMoved.value
  isDragging.value = false
  dragMode.value = null
  dragPreviewId.value = null

  if (track) {
    try {
      track.releasePointerCapture(e.pointerId)
    } catch {
      // Safe fallback
    }
  }

  if (wasDragged && targetId) {
    scrollToSection(targetId)
  }

  nextTick(() => syncPills(activeSection.value))
}

const handleNavClick = (id: string) => {
  if (dragMoved.value) {
    dragMoved.value = false
    return
  }
  scrollToSection(id)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
  if (isProgrammaticScroll || isDragging.value) return

  const offset = 180
  for (let i = navItems.length - 1; i >= 0; i--) {
    const item = navItems[i]
    if (!item) continue
    const el = document.getElementById(item.id)
    if (el && window.scrollY + offset >= el.offsetTop) {
      if (activeSection.value !== item.id) {
        activeSection.value = item.id
      }
      break
    }
  }
}

const handleResize = () => {
  syncPills(activeSection.value)
}

watch(activeSection, () => {
  nextTick(() => {
    syncPills(activeSection.value)
    const mobileEl = mobileItemRefs.value[activeSection.value]
    if (mobileEl && !isDragging.value) {
      mobileEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  })
})

watch(hoveredId, (val) => {
  if (!isDragging.value) {
    nextTick(() => syncPills(val || activeSection.value))
  }
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleResize, { passive: true })
  nextTick(() => {
    handleScroll()
    syncPills(activeSection.value)
  })
  if (typeof document !== 'undefined' && 'fonts' in document) {
    document.fonts.ready.then(() => syncPills(activeSection.value))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleResize)
  if (scrollLockTimer) clearTimeout(scrollLockTimer)
})
</script>

<template>
  <header class="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4 pt-[env(safe-area-inset-top)]">
    <!-- Primary Floating Liquid Glass Bar -->
    <div
      class="mx-auto max-w-5xl rounded-full transition-all duration-300 px-2.5 sm:px-3.5 py-2 flex items-center justify-between gap-2.5"
      :class="isScrolled ? 'ios-glass-strong shadow-glass-lg' : 'ios-glass'"
    >
      <!-- Dynamic Island Brand Pill -->
      <a
        href="#home"
        class="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full hover:bg-white/40 transition-colors shrink-0"
        @click.prevent="scrollToSection('home')"
      >
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span class="font-heading text-base sm:text-xl font-extrabold tracking-tight text-theme-main">
          Daffa<span class="text-theme-accent">.</span>
        </span>
      </a>

      <!-- Desktop Draggable / Sliding Liquid Glass Border Navbar -->
      <nav
        ref="desktopTrackRef"
        aria-label="Navigasi utama"
        class="hidden md:flex relative items-center gap-0.5 rounded-full ios-glass-subtle p-1 select-none touch-none cursor-grab active:cursor-grabbing"
        @pointerdown="handleTrackPointerDown($event, 'desktop')"
        @pointermove="handleTrackPointerMove($event, 'desktop')"
        @pointerup="handleTrackPointerUp($event, 'desktop')"
        @pointercancel="handleTrackPointerUp($event, 'desktop')"
        @mouseleave="hoveredId = null"
      >
        <!-- Sliding Liquid Glass Border Pill -->
        <span
          v-show="pillReady"
          aria-hidden="true"
          class="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full liquid-glass-pill"
          :class="[
            isDragging && dragMode === 'desktop'
              ? 'scale-[1.04] transition-none'
              : 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
          ]"
          :style="{
            width: `${pillWidth}px`,
            transform: `translate3d(${pillX}px, 0, 0)`,
          }"
        />

        <a
          v-for="item in navItems"
          :key="item.id"
          :ref="(el) => setDesktopItemRef(item.id, el)"
          :href="`#${item.id}`"
          class="relative z-10 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
          :class="
            (dragPreviewId || hoveredId || activeSection) === item.id
              ? 'text-theme-main'
              : 'text-theme-muted hover:text-theme-main'
          "
          @mouseenter="hoveredId = item.id"
          @click.prevent="handleNavClick(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Right CTA -->
      <a
        href="#contact"
        class="btn btn-primary !py-2 !px-4 !text-xs sm:!text-sm shrink-0"
        @click.prevent="scrollToSection('contact')"
      >
        Hubungi Saya
      </a>
    </div>

    <!-- Mobile / Android Swipeable & Draggable Liquid Glass Border Navbar -->
    <div class="md:hidden mx-auto max-w-md mt-2">
      <nav
        ref="mobileTrackRef"
        aria-label="Navigasi mobile"
        class="relative flex items-center justify-between gap-0.5 rounded-full ios-glass p-1 overflow-x-auto no-scrollbar select-none touch-none"
        @pointerdown="handleTrackPointerDown($event, 'mobile')"
        @pointermove="handleTrackPointerMove($event, 'mobile')"
        @pointerup="handleTrackPointerUp($event, 'mobile')"
        @pointercancel="handleTrackPointerUp($event, 'mobile')"
      >
        <!-- Sliding Liquid Glass Border Pill (Mobile) -->
        <span
          v-show="mobilePillReady"
          aria-hidden="true"
          class="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full liquid-glass-pill"
          :class="[
            isDragging && dragMode === 'mobile'
              ? 'scale-[1.04] transition-none'
              : 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
          ]"
          :style="{
            width: `${mobilePillWidth}px`,
            transform: `translate3d(${mobilePillX}px, 0, 0)`,
          }"
        />

        <a
          v-for="item in navItems"
          :key="item.id"
          :ref="(el) => setMobileItemRef(item.id, el)"
          :href="`#${item.id}`"
          class="relative z-10 flex-1 text-center px-2 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors duration-200 whitespace-nowrap"
          :class="
            (dragPreviewId || activeSection) === item.id
              ? 'text-theme-main'
              : 'text-theme-muted'
          "
          @click.prevent="handleNavClick(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
