<script setup lang="ts">
import { onMounted } from 'vue'
import Navbar from '@/components/Navbar.vue'
import { usePlantationStore } from '@/stores/plantationStore'
import { Trees, BookOpen, Download } from '@lucide/vue'

const store = usePlantationStore()

onMounted(async () => {
  await store.init()
})
</script>

<template>
  <div class="min-h-screen app-shell text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white transition-colors duration-200">
    <!-- Navbar -->
    <Navbar />

    <!-- Main Content Area -->
    <main class="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950 py-4 px-6 text-xs text-slate-500">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <Trees :size="15" class="text-emerald-500" />
          <span class="text-slate-400 font-medium">{{ $t('app.footerPilot') }}</span>
          <span>&bull;</span>
          <span>{{ $t('app.footerOrg') }}</span>
        </div>

        <div class="flex items-center gap-4 text-[11px]">
          <span>{{ $t('app.footerProject') }}</span>
          <span>&bull;</span>
          <span class="text-emerald-400 font-mono">{{ $t('app.footerStack') }}</span>
          <span>&bull;</span>
          <a
            href="/TermaGuard_AI_User_Manual.pdf"
            download="TermaGuard_AI_User_Manual.pdf"
            class="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
          >
            <BookOpen :size="12" />
            <span>{{ $t('app.downloadManual') }}</span>
            <Download :size="11" />
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
