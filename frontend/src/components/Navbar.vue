<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlantationStore } from '@/stores/plantationStore'
import { useI18n, type LocaleCode } from '@/i18n'
import { useTheme } from '@/composables/useTheme'
import {
  Trees,
  Activity,
  MapPin,
  AlertTriangle,
  Cpu,
  Layers,
  Radio,
  Wifi,
  Bug,
  History,
  Globe,
  Sun,
  Moon,
  BookOpen,
  Download
} from '@lucide/vue'

const store = usePlantationStore()
const route = useRoute()
const router = useRouter()
const { locale, setLocale, t } = useI18n()
const { theme, setTheme } = useTheme()

const languageOptions: { code: LocaleCode; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'zh', short: '中文', label: '中文' },
  { code: 'ms', short: 'BM', label: 'Bahasa Melayu' }
]

const navItems = computed(() => [
  { name: t('nav.dashboard'), path: '/', icon: Activity },
  { name: t('nav.stations'), path: '/stations', icon: MapPin },
  { name: t('nav.events'), path: '/events', icon: History },
  { name: t('nav.alerts'), path: '/alerts', icon: AlertTriangle, badge: true },
  { name: t('nav.analytics'), path: '/analytics', icon: Cpu },
  { name: t('nav.architecture'), path: '/architecture', icon: Layers }
])

const activeAlertCount = computed(() => store.activeAlerts.length)
</script>

<template>
  <header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
    <!-- Top Micro Bar -->
    <div class="px-4 py-1.5 bg-slate-950/80 border-b border-slate-800/80 text-xs flex flex-wrap items-center justify-between gap-3 text-slate-400">
      <div class="flex items-center gap-3">
        <span class="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
          <Trees :size="13" />
          {{ $t('nav.farmBlock') }}
        </span>
        <span class="text-slate-600">|</span>
        <span class="text-slate-300">{{ $t('nav.cadenceLabel') }} <strong>{{ $t('nav.cadenceValue') }}</strong></span>
      </div>

      <div class="flex flex-wrap items-center gap-3 md:gap-4">
        <!-- Cadence state -->
        <div class="flex items-center gap-2 text-[11px]">
          <span class="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-mono">
            {{ $t('nav.asleepCount', { count: store.dormantStationsCount }) }}
          </span>
          <span class="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-mono">
            {{ $t('nav.activeCount', { count: store.triggeredStationsCount }) }}
          </span>
        </div>

        <!-- Gateway status -->
        <div class="flex items-center gap-1.5">
          <Radio :size="12" class="text-emerald-400" />
          <span>{{ $t('nav.gatewayLabel') }} <strong class="text-emerald-300">{{ $t('nav.gatewayStatus') }}</strong></span>
        </div>

        <!-- WebSocket Status -->
        <div class="flex items-center gap-1.5">
          <Wifi :size="12" class="text-cyan-400" />
          <span>{{ $t('nav.wsLabel') }} <strong class="text-cyan-300">{{ $t('nav.wsStatus') }}</strong></span>
        </div>

        <span class="text-slate-500 text-[11px]">{{ $t('nav.syncLabel') }} {{ store.lastSyncTime }}</span>

        <!-- Day / Night Mode Switcher -->
        <div
          class="flex items-center gap-1 pl-2 border-l border-slate-800"
          :title="$t('theme.label')"
        >
          <div class="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800">
            <button
              type="button"
              @click="setTheme('light')"
              :title="$t('theme.switchToDay')"
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer"
              :class="[
                theme === 'light'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              ]"
            >
              <Sun :size="12" />
              <span>{{ $t('theme.day') }}</span>
            </button>
            <button
              type="button"
              @click="setTheme('dark')"
              :title="$t('theme.switchToNight')"
              class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer"
              :class="[
                theme === 'dark'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              ]"
            >
              <Moon :size="12" />
              <span>{{ $t('theme.night') }}</span>
            </button>
          </div>
        </div>

        <!-- Language Switcher -->
        <div
          class="flex items-center gap-1 pl-2 border-l border-slate-800"
          :title="$t('lang.label')"
        >
          <Globe :size="13" class="text-emerald-400 mr-0.5" />
          <div class="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800">
            <button
              v-for="opt in languageOptions"
              :key="opt.code"
              type="button"
              @click="setLocale(opt.code)"
              :title="opt.label"
              class="px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer"
              :class="[
                locale === opt.code
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              ]"
            >
              {{ opt.short }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="px-4 py-3 flex items-center justify-between gap-4">
      <!-- Brand -->
      <div class="flex items-center gap-3 cursor-pointer" @click="router.push('/')">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-950/50 text-white font-bold text-lg border border-emerald-400/30">
          <Bug :size="22" class="text-emerald-100" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="font-extrabold text-base tracking-wide text-white">TERMA-GUARD<span class="text-emerald-400">.AI</span></span>
            <span class="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
              {{ $t('nav.lowPowerBadge') }}
            </span>
          </div>
          <p class="text-[11px] text-slate-400 font-normal">{{ $t('nav.subtitle') }}</p>
        </div>
      </div>

      <!-- Nav Links -->
      <nav class="hidden md:flex items-center gap-1 flex-wrap justify-end">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap"
          :class="[
            route.path === item.path
              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
          ]"
        >
          <component :is="item.icon" :size="16" />
          <span>{{ item.name }}</span>
          <span
            v-if="item.badge && activeAlertCount > 0"
            class="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950"
          >
            {{ activeAlertCount }}
          </span>
        </router-link>

        <span class="h-5 w-px bg-slate-800 mx-1"></span>

        <a
          href="/TermaGuard_AI_User_Manual.pdf"
          download="TermaGuard_AI_User_Manual.pdf"
          :title="$t('nav.userManualTitle')"
          class="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all whitespace-nowrap shrink-0"
        >
          <BookOpen :size="15" />
          <span>{{ $t('nav.userManual') }}</span>
          <Download :size="13" class="opacity-90" />
        </a>
      </nav>
    </div>
  </header>
</template>
