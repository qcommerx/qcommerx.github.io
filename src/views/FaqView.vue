<template>
  <main class="pt-28 pb-16">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-extrabold mb-4">
          <span class="underline-accent">FAQ</span>
        </h2>
        <p class="text-gray-400">Perguntas Frequentes (FAQ)</p>
      </div>
      <div class="max-w-2xl mx-auto">
        <FaqAccordion :items="faqItems" />
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { useMeta } from '../composables/useMeta.js'

onMounted(() => {
  useMeta({
    title: 'FAQ – Perguntas Frequentes sobre Registro de Marcas',
    description: 'Tire suas dúvidas sobre registro de marcas no INPI. Veja as perguntas mais frequentes e entenda como proteger sua marca no Brasil.',
    url: 'https://www.qcommerx.com.br/faq',
    image: 'https://www.qcommerx.com.br/assets/img/og-cover.jpg',
    imageAlt: 'QCommerx FAQ – Dúvidas sobre registro de marcas no INPI',
    keywords: 'FAQ registro de marca, dúvidas INPI, perguntas frequentes marca registrada, como registrar marca Brasil',
    type: 'website',
  })
})

const faqItems = [
  { question: 'O que é este e-book?', answer: 'Este e-book é um guia completo e simplificado para ajudá-lo(a) a entender o processo de registro de marcas no INPI. Nele, você encontrará orientações práticas, dicas úteis e informações atualizadas para proteger sua marca de forma mais eficaz.' },
  { question: 'Quem deve baixar este e-book?', answer: 'Qualquer pessoa ou empresa interessada em registrar uma marca no Brasil. Se você é empreendedor(a), gestor(a) de uma startup, ou quer fortalecer a identidade do seu negócio, este e-book foi feito para você.' },
  { question: 'Qual é o conteúdo abordado no e-book?', answer: '- Passo a passo para o registro da marca no INPI\n- Dicas para evitar erros comuns e economizar tempo\n- Entendimento dos principais requisitos legais\n- Orientações sobre como manter sua marca protegida a longo prazo\n- Tendências e atualizações sobre o registro de marcas' },
  { question: 'Preciso de conhecimento prévio para entender o conteúdo?', answer: 'Não. O e-book foi elaborado de maneira simples e direta, permitindo que mesmo quem não possui conhecimento prévio sobre registro de marcas possa compreender facilmente o processo.' },
  { question: 'O e-book substitui a contratação de um profissional especializado?', answer: 'O e-book oferece diretrizes e dicas valiosas, mas não substitui o trabalho de um advogado ou agente especializado em propriedade intelectual. Caso seu caso seja mais complexo, recomendamos buscar aconselhamento profissional.' },
  { question: 'O conteúdo do e-book é atualizado?', answer: 'Nosso objetivo é manter o e-book atualizado com as últimas informações disponíveis, incluindo mudanças nas normas do INPI e em tendências de registro de marcas. Verifique periodicamente se há novas versões disponíveis.' },
]
</script>
