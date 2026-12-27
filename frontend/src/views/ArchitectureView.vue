<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import {
  Layers,
  Server,
  Database,
  Radio
} from '@lucide/vue'

const { tm } = useI18n()

const services = computed(() => tm.value.architecture.services)
const hardwareBom = computed(() => tm.value.architecture.hardwareBom)
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
      <h2 class="text-lg font-black text-white flex items-center gap-2">
        <Layers :size="20" class="text-purple-400" />
        <span>{{ $t('architecture.title') }}</span>
      </h2>
      <p class="text-xs text-slate-400">{{ $t('architecture.subtitle') }}</p>
    </div>

    <!-- Visual Architecture Flowchart -->
    <div class="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl">
      <h3 class="text-sm font-bold text-white mb-4 flex items-center gap-2">
        <Server :size="16" class="text-emerald-400" />
        <span>{{ $t('architecture.topologyTitle') }}</span>
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
        <!-- Stage 1 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-mono text-emerald-400 uppercase font-bold mb-1">{{ $t('architecture.stage1Tag') }}</div>
            <h4 class="font-bold text-white mb-2">{{ $t('architecture.stage1Title') }}</h4>
            <ul class="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>{{ $t('architecture.stage1Item1') }}</li>
              <li>{{ $t('architecture.stage1Item2') }}</li>
              <li>{{ $t('architecture.stage1Item3') }}</li>
              <li>{{ $t('architecture.stage1Item4') }}</li>
            </ul>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-cyan-400 font-mono">
            {{ $t('architecture.stage1Link') }}
          </div>
        </div>

        <!-- Stage 2 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30 flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-mono text-amber-400 uppercase font-bold mb-1">{{ $t('architecture.stage2Tag') }}</div>
            <h4 class="font-bold text-white mb-2 flex items-center gap-1">
              <span>{{ $t('architecture.stage2Title') }}</span>
              <Radio :size="12" class="text-amber-400" />
            </h4>
            <ul class="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>{{ $t('architecture.stage2Item1') }}</li>
              <li>{{ $t('architecture.stage2Item2') }}</li>
              <li>{{ $t('architecture.stage2Item3') }}</li>
              <li>{{ $t('architecture.stage2Item4') }}</li>
            </ul>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-emerald-400 font-mono">
            {{ $t('architecture.stage2Link') }}
          </div>
        </div>

        <!-- Stage 3 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-mono text-cyan-400 uppercase font-bold mb-1">{{ $t('architecture.stage3Tag') }}</div>
            <h4 class="font-bold text-white mb-2">{{ $t('architecture.stage3Title') }}</h4>
            <ul class="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>{{ $t('architecture.stage3Item1') }}</li>
              <li>{{ $t('architecture.stage3Item2') }}</li>
              <li>{{ $t('architecture.stage3Item3') }}</li>
              <li>{{ $t('architecture.stage3Item4') }}</li>
            </ul>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-purple-400 font-mono">
            {{ $t('architecture.stage3Link') }}
          </div>
        </div>

        <!-- Stage 4 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30 flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-mono text-purple-400 uppercase font-bold mb-1">{{ $t('architecture.stage4Tag') }}</div>
            <h4 class="font-bold text-white mb-2">{{ $t('architecture.stage4Title') }}</h4>
            <ul class="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>{{ $t('architecture.stage4Item1') }}</li>
              <li>{{ $t('architecture.stage4Item2') }}</li>
              <li>{{ $t('architecture.stage4Item3') }}</li>
              <li>{{ $t('architecture.stage4Item4') }}</li>
            </ul>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-emerald-400 font-mono">
            {{ $t('architecture.stage4Link') }}
          </div>
        </div>

        <!-- Stage 5 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-mono text-emerald-400 uppercase font-bold mb-1">{{ $t('architecture.stage5Tag') }}</div>
            <h4 class="font-bold text-white mb-2">{{ $t('architecture.stage5Title') }}</h4>
            <ul class="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>{{ $t('architecture.stage5Item1') }}</li>
              <li>{{ $t('architecture.stage5Item2') }}</li>
              <li>{{ $t('architecture.stage5Item3') }}</li>
              <li>{{ $t('architecture.stage5Item4') }}</li>
            </ul>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-800 text-[10px] text-emerald-400 font-semibold">
            {{ $t('architecture.stage5Link') }}
          </div>
        </div>
      </div>
    </div>

    <!-- Two Database Tables Schema Breakdown -->
    <div class="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h3 class="text-sm font-bold text-white flex items-center gap-2">
            <Database :size="16" class="text-cyan-400" />
            <span>{{ $t('architecture.schemaTitle') }}</span>
          </h3>
          <p class="text-xs text-slate-400">{{ $t('architecture.schemaSub') }}</p>
        </div>
        <span class="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
          {{ $t('architecture.wsMonitorsBadge') }}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
        <!-- Table 1 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <div class="flex items-center justify-between border-b border-slate-800 pb-2">
            <span class="font-bold text-white text-sm font-sans flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              {{ $t('architecture.table1Title') }}
            </span>
            <span class="text-[10px] text-emerald-400 font-sans font-semibold">{{ $t('architecture.table1Badge') }}</span>
          </div>
          <p class="text-[11px] font-sans text-slate-400">
            {{ $t('architecture.table1Desc') }}
          </p>
          <div class="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
            <div><strong class="text-amber-400">station_id</strong>: VARCHAR (PK)</div>
            <div><strong>code</strong>: VARCHAR (e.g. ST-00, ST-01)</div>
            <div><strong>name / description</strong>: TEXT</div>
            <div><strong>coordinates</strong>: FLOAT[2] [latitude, longitude]</div>
            <div><strong>station_type</strong>: VARCHAR ('master' | 'peripheral')</div>
            <div><strong>plantation_zone</strong>: VARCHAR (e.g. Zone A - Core)</div>
            <div><strong>tree_tag</strong>: VARCHAR (e.g. PW-RMB-0101)</div>
            <div><strong>moisture_threshold</strong>: NUMERIC (65.0%)</div>
          </div>
          <div class="text-[10px] text-slate-500 font-sans">
            REST Endpoints: <span class="text-cyan-300">GET /api/v1/stations</span> &bull; <span class="text-emerald-300">PUT /api/v1/stations/{id}</span>
          </div>
        </div>

        <!-- Table 2 -->
        <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
          <div class="flex items-center justify-between border-b border-slate-800 pb-2">
            <span class="font-bold text-white text-sm font-sans flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
              {{ $t('architecture.table2Title') }}
            </span>
            <span class="text-[10px] text-amber-400 font-sans font-semibold">{{ $t('architecture.table2Badge') }}</span>
          </div>
          <p class="text-[11px] font-sans text-slate-400">
            {{ $t('architecture.table2Desc') }}
          </p>
          <div class="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1">
            <div><strong class="text-amber-400">event_id</strong>: VARCHAR (PK)</div>
            <div><strong>station_id</strong>: VARCHAR (FK &rarr; stations.station_id)</div>
            <div><strong>timestamp</strong>: DATETIME</div>
            <div><strong>event_type</strong>: ENUM ('daily_heartbeat' | '15min_triggered_event')</div>
            <div><strong>soil_moisture</strong>: DECIMAL (0-100%)</div>
            <div><strong>acoustic_score</strong>: INT (Nullable: null when gated asleep)</div>
            <div><strong>battery_level &amp; voltage</strong>: INT, DECIMAL</div>
            <div><strong>predict_level</strong>: ENUM (Safe, Low, Medium, High)</div>
          </div>
          <div class="text-[10px] text-slate-500 font-sans">
            Stream: <span class="text-amber-400">WS /ws/events (event_inserted)</span> &bull; <span class="text-cyan-300">GET /api/v1/stations/{id}/events</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Table 3.6: Cloud Microservice Stack -->
    <div class="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl">
      <h3 class="text-sm font-bold text-white mb-3">{{ $t('architecture.stackTitle') }}</h3>
      
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs text-slate-300">
          <thead class="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800 font-mono">
            <tr>
              <th class="py-2.5 px-3">{{ $t('architecture.colServiceRole') }}</th>
              <th class="py-2.5 px-3">{{ $t('architecture.colBaseEnv') }}</th>
              <th class="py-2.5 px-3">{{ $t('architecture.colPort') }}</th>
              <th class="py-2.5 px-3">{{ $t('architecture.colRoleFunc') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr v-for="srv in services" :key="srv.name" class="hover:bg-slate-800/30">
              <td class="py-3 px-3 font-semibold text-white">{{ srv.name }}</td>
              <td class="py-3 px-3 font-mono text-cyan-300">{{ srv.tech }}</td>
              <td class="py-3 px-3 font-mono text-amber-300">{{ srv.port }}</td>
              <td class="py-3 px-3 text-slate-400">{{ srv.role }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Hardware Bill of Materials & Budget Compliance -->
    <div class="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-xl">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-white">{{ $t('architecture.bomTitle') }}</h3>
        <span class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
          {{ $t('architecture.bomBudget') }}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="hw in hardwareBom"
          :key="hw.item"
          class="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
        >
          <div>
            <div class="font-bold text-white">{{ hw.item }}</div>
            <div class="text-[11px] text-slate-400">{{ hw.role }}</div>
          </div>
          <span class="font-mono text-cyan-400 font-semibold px-2 py-1 bg-slate-900 rounded border border-slate-800">
            {{ hw.qty }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
