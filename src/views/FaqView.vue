<template>
  <main class="pt-28 pb-16">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-extrabold mb-4 text-heading">
          Perguntas frequentes
        </h1>
      </div>
      <div class="max-w-2xl mx-auto">
        <FaqAccordion :items="faqItems" />
      </div>
      <div class="max-w-2xl mx-auto mt-12 cta-strip rounded-2xl p-6 md:p-8 text-center">
        <h2 class="text-xl font-extrabold mb-6">
          Dê o primeiro passo para proteger sua marca hoje
        </h2>
        <div class="flex justify-center">
          <AmazonCta align="center" note-on-strip />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import AmazonCta from '../components/AmazonCta.vue'
import { useMeta } from '../composables/useMeta.js'
import { faqItems } from '../data/faqItems.js'

onMounted(() => {
  useMeta({
    title: 'FAQ – Perguntas Frequentes sobre Registro de Marcas',
    description: 'Tire suas dúvidas sobre registro de marcas no INPI. Veja as perguntas mais frequentes e entenda como proteger sua marca no Brasil.',
    url: 'https://www.qcommerx.com.br/faq',
    image: 'https://www.qcommerx.com.br/assets/img/ebook-cover.jpg',
    imageAlt: 'Capa da 2ª edição: Como Registrar Sua Marca Quase Sozinho',
    imageWidth: '938',
    imageHeight: '1500',
    keywords: 'FAQ registro de marca, dúvidas INPI, perguntas frequentes marca registrada, como registrar marca Brasil',
    type: 'website',
  })
})
</script>
