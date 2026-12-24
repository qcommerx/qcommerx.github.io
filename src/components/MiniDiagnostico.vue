<template>
  <section class="py-12 xl:py-16" aria-labelledby="diagnostico-heading">
    <div class="container mx-auto px-4">
      <div class="bento-card p-6 md:p-10 max-w-3xl mx-auto">
        <p class="text-brand-secondary text-sm font-semibold mb-3">Mini-diagnóstico</p>
        <h2 id="diagnostico-heading" class="text-2xl md:text-3xl font-extrabold mb-3 text-[#F4F4F4]">
          Sua marca já está pronta para protocolar no e-INPI?
        </h2>
        <p class="text-[#C8C8C8] mb-8 leading-relaxed">
          Responda três perguntas rápidas. O resultado aparece na hora, neste navegador, sem cadastro.
        </p>

        <div class="space-y-5">
          <fieldset
            v-for="item in questions"
            :key="item.id"
            class="border border-white/10 rounded-xl p-4"
          >
            <legend class="font-semibold text-[#F4F4F4] px-1">{{ item.label }}</legend>
            <div class="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                class="min-h-[44px] min-w-[88px] px-4 rounded-lg border text-base font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
                :class="answers[item.id] === true ? 'bg-brand-secondary text-black border-brand-secondary' : 'border-white/20 text-[#E8E8E8] hover:border-brand-secondary/60'"
                :aria-pressed="answers[item.id] === true"
                @click="setAnswer(item.id, true)"
              >
                Sim
              </button>
              <button
                type="button"
                class="min-h-[44px] min-w-[88px] px-4 rounded-lg border text-base font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
                :class="answers[item.id] === false ? 'bg-white text-black border-white' : 'border-white/20 text-[#E8E8E8] hover:border-brand-secondary/60'"
                :aria-pressed="answers[item.id] === false"
                @click="setAnswer(item.id, false)"
              >
                Não
              </button>
            </div>
          </fieldset>
        </div>

        <div
          v-if="guidance"
          class="mt-8 rounded-xl border border-brand-secondary/30 bg-brand-secondary/10 p-5"
          role="status"
          aria-live="polite"
        >
          <p class="font-bold text-[#F4F4F4] mb-2">{{ guidance.title }}</p>
          <p class="text-[#D8D8D8] leading-relaxed">{{ guidance.body }} A 2ª edição detalha essas etapas; a decisão do pedido continua sendo do INPI.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive } from 'vue'

const questions = [
  { id: 'busca', label: 'Já fez a busca prévia de anterioridade no INPI?' },
  { id: 'nice', label: 'Já definiu a classe de Nice correta?' },
  { id: 'docs', label: 'Já separou a documentação e o logotipo?' },
]

const answers = reactive({
  busca: null,
  nice: null,
  docs: null,
})

function setAnswer(id, value) {
  answers[id] = value
}

const guidance = computed(() => {
  const values = Object.values(answers)
  if (values.some((value) => value === null)) return null

  const missing = []
  if (answers.busca === false) missing.push('busca prévia de anterioridade')
  if (answers.nice === false) missing.push('definição da classe de Nice')
  if (answers.docs === false) missing.push('documentação e logotipo')

  if (missing.length === 0) {
    return {
      title: 'Os três pontos básicos estão encaminhados.',
      body: 'A 2ª edição ajuda a conferir o protocolo no e-INPI, acompanhar prazos e reduzir erros depois do depósito. Vale revisar o passo a passo antes de enviar o pedido.',
    }
  }

  if (missing.length === 3) {
    return {
      title: 'Ainda falta preparar a base do pedido.',
      body: 'Antes de protocolar, faça a busca prévia, escolha a classe de Nice e organize a documentação. A 2ª edição explica cada uma dessas etapas com o fluxo do INPI.',
    }
  }

  return {
    title: 'Há pontos para resolver antes do protocolo.',
    body: `Priorize: ${missing.join(', ')}. Avançar sem isso aumenta o risco de exigência, oposição ou retrabalho. O guia da 2ª edição mostra como fechar essas lacunas.`,
  }
})
</script>
