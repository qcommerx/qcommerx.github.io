<template>
  <main>
    <HeroSection />
    <AudienceSection />
    <BentoGrid />

    <section class="py-8 xl:py-10" aria-labelledby="mid-cta-heading">
      <div class="container mx-auto px-4">
        <div class="bento-card p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 id="mid-cta-heading" class="text-2xl font-extrabold text-[#F4F4F4] mb-2">
              {{ BOOK_SPECS }}
            </h2>
          </div>
          <AmazonCta class="flex-shrink-0" />
        </div>
      </div>
    </section>

    <MiniDiagnostico />
    <ValueAuthority />

    <section id="faq" class="py-12 xl:py-16" aria-labelledby="home-faq-heading">
      <div class="container mx-auto px-4">
        <div class="text-center mb-10">
          <h2 id="home-faq-heading" class="text-3xl font-extrabold mb-4 text-[#F4F4F4]">
            Perguntas frequentes
          </h2>
        </div>
        <div class="max-w-2xl mx-auto">
          <FaqAccordion :items="faqItems" />
        </div>
        <p class="text-center mt-8">
          <RouterLink
            to="/faq"
            class="text-brand-secondary font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
          >
            Abrir a página completa de FAQ
          </RouterLink>
        </p>
      </div>
    </section>

    <section class="py-12 xl:py-16 mb-4">
      <div class="container mx-auto px-4">
        <div class="bg-brand-primary rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 border border-white/10">
          <div>
            <h2 class="text-2xl md:text-3xl font-extrabold text-brand-secondary mb-2">
              Dê o primeiro passo para proteger sua marca hoje
            </h2>
          </div>
          <AmazonCta variant="light" class="flex-shrink-0" />
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import HeroSection from '../components/HeroSection.vue'
import AudienceSection from '../components/AudienceSection.vue'
import BentoGrid from '../components/BentoGrid.vue'
import MiniDiagnostico from '../components/MiniDiagnostico.vue'
import ValueAuthority from '../components/ValueAuthority.vue'
import AmazonCta from '../components/AmazonCta.vue'
import { useMeta } from '../composables/useMeta.js'
import { faqItems } from '../data/faqItems.js'
import { BOOK_SPECS } from '../data/product.js'

onMounted(() => {
  useMeta({
    title: 'Como Registrar Sua Marca no INPI – Guia Prático (2ª edição)',
    documentTitle: 'Como Registrar Sua Marca no INPI – Guia Prático (2ª edição) | QCommerx',
    description:
      'Guia passo a passo para registrar sua marca no INPI: pesquisa, pedido, prazos e o que fazer se for negado. 2ª edição, no Kindle.',
    ogTitle: 'Registre sua marca no INPI sem se perder no processo',
    ogDescription:
      'Da pesquisa de nome ao deferimento: um guia direto, para quem nunca fez um registro. 2ª edição disponível na Amazon (Kindle).',
    twitterTitle: 'Registre sua marca no INPI sem se perder no processo',
    twitterDescription:
      'Da pesquisa de nome ao deferimento: um guia direto, para quem nunca fez um registro. 2ª edição disponível na Amazon (Kindle).',
    url: 'https://www.qcommerx.com.br/',
    image: 'https://www.qcommerx.com.br/assets/img/ebook-cover.jpg',
    imageAlt: 'Capa da 2ª edição: Como Registrar Sua Marca Quase Sozinho',
    imageWidth: '938',
    imageHeight: '1500',
    keywords:
      'registro de marca, INPI, propriedade intelectual, marca registrada, e-book, como registrar marca no Brasil, proteção de marca, e-INPI, 2ª edição',
  })
})
</script>
