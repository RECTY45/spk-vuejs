<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Peringkat Hasil Keputusan</h1>
        <p class="text-sm text-slate-500 mt-1">Hasil rekomendasi alternatif terbaik berdasarkan perhitungan metode SAW</p>
      </div>
      <router-link 
        to="/perhitungan" 
        class="inline-flex items-center justify-center px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-xs"
      >
        <Calculator class="w-4.5 h-4.5 mr-2" />
        Detail Perhitungan
      </router-link>
    </div>

    <!-- Empty State / No rankings calculated -->
    <div v-if="store.ranking.length === 0" class="bg-white border border-slate-200 rounded-2xl py-20 text-center shadow-xs">
      <div class="max-w-md mx-auto space-y-3 px-4">
        <Trophy class="w-12 h-12 text-slate-300 mx-auto" />
        <h3 class="font-bold text-slate-900">Belum Ada Data Perangkat</h3>
        <p class="text-xs text-slate-550 leading-relaxed">
          Silakan jalankan perhitungan metode SAW terlebih dahulu untuk menghasilkan daftar perangkingan alternatif keputusan.
        </p>
        <router-link 
          to="/perhitungan" 
          class="inline-block px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
        >
          Proses Sekarang
        </router-link>
      </div>
    </div>

    <div v-else class="space-y-8">
      <!-- Top 3 Podium Showcase Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <!-- 2nd Place -->
        <div 
          v-if="store.ranking[1]"
          class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative order-2 md:order-1 flex flex-col items-center text-center group hover:border-slate-300 transition-colors"
        >
          <div class="absolute top-4 left-4 text-xs font-bold text-slate-400">🥈 Juara 2</div>
          <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-xl shadow-xs mt-4">
            🥈
          </div>
          <h4 class="font-bold text-slate-900 mt-4 line-clamp-2 min-h-[40px] text-sm leading-relaxed">
            {{ store.ranking[1].nama }}
          </h4>
          <p class="text-xs text-blue-600 font-extrabold mt-2 bg-blue-50 px-3 py-1 rounded-full">
            Skor: {{ store.ranking[1].nilai_saw }}
          </p>
          <span class="text-[10px] text-slate-450 font-bold mt-2 uppercase tracking-wide">Alternatif {{ store.ranking[1].kode }}</span>
        </div>

        <!-- 1st Place (Gold / Center Podium) -->
        <div 
          v-if="store.ranking[0]"
          class="bg-gradient-to-b from-blue-50 to-white border-2 border-blue-500 rounded-2xl p-8 shadow-md relative order-1 md:order-2 flex flex-col items-center text-center ring-4 ring-blue-500/10 group transform md:-translate-y-2 hover:scale-[1.02] transition-all"
        >
          <div class="absolute top-4 left-4 text-xs font-black text-blue-600 uppercase tracking-wider">🏆 Juara 1</div>
          <div class="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center border-2 border-amber-300 text-3xl shadow-sm animate-bounce mt-2">
            🥇
          </div>
          <h4 class="font-extrabold text-slate-950 mt-4 line-clamp-2 min-h-[48px] text-base leading-relaxed">
            {{ store.ranking[0].nama }}
          </h4>
          <p class="text-sm text-blue-650 font-black mt-3 bg-blue-100 px-4 py-1.5 rounded-full shadow-inner">
            Skor Utama: {{ store.ranking[0].nilai_saw }}
          </p>
          <span class="text-[10px] text-slate-400 font-bold mt-2.5 uppercase tracking-widest">Alternatif {{ store.ranking[0].kode }}</span>
        </div>

        <!-- 3rd Place -->
        <div 
          v-if="store.ranking[2]"
          class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative order-3 flex flex-col items-center text-center group hover:border-slate-300 transition-colors"
        >
          <div class="absolute top-4 left-4 text-xs font-bold text-slate-400">🥉 Juara 3</div>
          <div class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center border border-orange-200 text-xl shadow-xs mt-4">
            🥉
          </div>
          <h4 class="font-bold text-slate-900 mt-4 line-clamp-2 min-h-[40px] text-sm leading-relaxed">
            {{ store.ranking[2].nama }}
          </h4>
          <p class="text-xs text-blue-600 font-extrabold mt-2 bg-blue-50 px-3 py-1 rounded-full">
            Skor: {{ store.ranking[2].nilai_saw }}
          </p>
          <span class="text-[10px] text-slate-450 font-bold mt-2 uppercase tracking-wide">Alternatif {{ store.ranking[2].kode }}</span>
        </div>
      </div>

      <!-- Detailed Rankings Table -->
      <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div class="p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 class="font-bold text-slate-900 text-sm">Daftar Peringkat Seluruh Alternatif</h3>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-150 bg-slate-50/75 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th class="py-4 px-6 w-24 text-center">Peringkat</th>
                <th class="py-4 px-6 w-24 text-center">Kode</th>
                <th class="py-4 px-6">Nama Alternatif (Aplikasi / Proposal Penelitian)</th>
                <th class="py-4 px-6 text-center w-40">Nilai SAW</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm">
              <tr 
                v-for="alt in store.ranking" 
                :key="alt.kode" 
                class="hover:bg-slate-50/50 transition-colors"
              >
                <!-- Medal badges for top 3, numbers for rest -->
                <td class="py-4.5 px-6 text-center">
                  <span 
                    v-if="alt.ranking === 1" 
                    class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200"
                  >
                    🥇 Juara 1
                  </span>
                  <span 
                    v-else-if="alt.ranking === 2" 
                    class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    🥈 Juara 2
                  </span>
                  <span 
                    v-else-if="alt.ranking === 3" 
                    class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-850 border border-orange-200"
                  >
                    🥉 Juara 3
                  </span>
                  <span 
                    v-else 
                    class="w-6 h-6 flex items-center justify-center font-bold text-slate-500 rounded-full mx-auto"
                  >
                    {{ alt.ranking }}
                  </span>
                </td>
                <td class="py-4.5 px-6 text-center font-bold text-blue-600">{{ alt.kode }}</td>
                <td class="py-4.5 px-6 font-semibold text-slate-900 leading-relaxed">{{ alt.nama }}</td>
                <td class="py-4.5 px-6 text-center font-extrabold text-blue-600 text-base">{{ alt.nilai_saw }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { Trophy, Calculator } from 'lucide-vue-next'

const store = useSpkStore()

onMounted(async () => {
  await store.fetchRanking()
})
</script>
