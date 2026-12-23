<template>

  <main>
    <!-- Hero Section -->
    <header class="pt-24 pb-0">
      <div class="container mx-auto px-4 pt-8 xl:pt-12">
        <div class="flex flex-col items-center text-center">
          <h1 class="text-4xl md:text-5xl font-extrabold mb-6 leading-tight max-w-3xl">
            Registre Sua Marca no INPI com Segurança e&nbsp;
            <span class="underline-accent">Eficiência</span>.
          </h1>
          <p class="text-lg text-gray-400 mb-8 max-w-2xl">
            Sabemos que você dedica muito tempo e esforço ao seu negócio. A proteção da sua marca no INPI é essencial desde o início. Foi pensando nisso que criamos este e-book especialmente para você.
          </p>
          <div class="flex justify-center">
            <a
              href="https://www.amazon.com.br/gp/product/B09GX8NRDB"
              rel="noopener noreferrer"
              target="_blank"
              class="btn-light shadow-xl text-lg"
            >
              Obter o Livro
            </a>
          </div>
        </div>
        <div class="mt-12 flex justify-center">
          <img
            src="/assets/img/banner.webp"
            alt="QCommerx banner"
            class="w-full max-w-2xl rounded-xl"
          />
        </div>
      </div>
    </header>

    <!-- Features Grid -->
    <section class="py-12 xl:py-16">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="bg-bg-surface border border-white/10 rounded-xl p-6 flex flex-col gap-4 hover:border-brand-secondary/40 transition-colors duration-200"
          >
            <div class="w-12 h-12 rounded-lg bg-brand-secondary/20 flex items-center justify-center">
              <component :is="feature.icon" class="w-6 h-6 text-brand-secondary" />
            </div>
            <div>
              <h4 class="font-bold text-lg mb-2">{{ feature.title }}</h4>
              <p class="text-gray-400 text-sm leading-relaxed">{{ feature.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="py-12 xl:py-16">
      <div class="container mx-auto px-4">
        <div class="bg-brand-primary rounded-2xl overflow-hidden">
          <div class="grid grid-cols-1 md:grid-cols-2">
            <!-- Text -->
            <div class="p-8 md:p-12 flex flex-col justify-center order-2 md:order-1">
              <h2 class="text-2xl md:text-3xl font-extrabold text-white mb-4">
                Economize Tempo e Dinheiro
              </h2>
              <p class="text-white/80 mb-8">
                Com dicas atualizadas e orientadas ao mercado, você agiliza o processo de registro, garantindo mais eficiência e reduzindo custos.
              </p>
              <div>
                <a
                  href="https://www.amazon.com.br/gp/product/B09GX8NRDB"
                  rel="noopener noreferrer"
                  target="_blank"
                  class="btn-secondary inline-block"
                >
                  Obter o Livro
                </a>
              </div>
            </div>
            <!-- Image -->
            <div class="order-1 md:order-2 flex items-end justify-center pt-8 md:pt-0">
              <img
                src="/assets/img/ebook-cover.jpg"
                alt="E-book cover"
                class="w-48 md:w-56 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Preview -->
    <section class="py-12 xl:py-16 mb-8">
      <div class="container mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="text-3xl font-extrabold mb-4">
            <span class="underline-accent">FAQ</span>
          </h2>
          <p class="text-gray-400">Perguntas Frequentes (FAQ)</p>
        </div>
        <FaqAccordion :items="faqItems" />
      </div>
    </section>

    <!-- Bottom CTA Banner -->
    <section class="py-12 xl:py-16">
      <div class="container mx-auto px-4">
        <div class="bg-brand-primary rounded-2xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h2 class="text-2xl md:text-3xl font-extrabold text-brand-secondary mb-2">
              Garanta a Segurança da sua Marca
            </h2>
            <p class="text-white/80">Não deixe sua marca vulnerável. Proteja seu negócio no mercado.</p>
          </div>
          <a
            href="https://www.amazon.com.br/gp/product/B09GX8NRDB"
            rel="noopener noreferrer"
            target="_blank"
            class="btn-light text-lg whitespace-nowrap flex-shrink-0"
          >
            Baixar o Livro
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { h, onMounted } from 'vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { useMeta } from '../composables/useMeta.js'

onMounted(() => {
  useMeta({
    title: 'Registre Sua Marca no INPI – Guia Completo',
    description: 'Aprenda a registrar sua marca no INPI de forma simples e rápida. Baixe grátis nosso e-book e proteja seu negócio com segurança e eficiência.',
    url: 'https://www.qcommerx.com.br/',
    image: 'https://www.qcommerx.com.br/assets/img/512.png',
    imageAlt: 'QCommerx – E-book Registro de Marcas no INPI',
    keywords: 'registro de marca, INPI, propriedade intelectual, marca registrada, e-book grátis, como registrar marca no Brasil, proteção de marca',
  })
})

// Simple inline SVG icon components
const SchoolIcon = {
  render: () => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: '24', height: '24',
    viewBox: '0 0 24 24', 'stroke-width': '2', stroke: 'currentColor',
    fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  }, [
    h('path', { 'stroke': 'none', d: 'M0 0h24v24H0z', fill: 'none' }),
    h('path', { d: 'M22 9l-10 -4l-10 4l10 4l10 -4v6' }),
    h('path', { d: 'M6 10.6v5.4a6 3 0 0 0 12 0v-5.4' }),
  ]),
}

const features = [
  {
    icon: SchoolIcon,
    title: 'Para que serve?',
    description: 'Sabemos que você dedica muito tempo ao seu negócio e a importância de proteger sua marca desde o início.',
  },
  {
    icon: SchoolIcon,
    title: 'O Passo a passo',
    description: 'Entenda claramente cada etapa para registrar sua marca no INPI, evitando erros que custam tempo e dinheiro.',
  },
  {
    icon: SchoolIcon,
    title: 'Conteúdo Prático',
    description: 'O e-book foi escrito de forma simples e direta, sendo mais objetivo, relevante e sem confusão.',
  },
]

const faqItems = [
  { question: 'O que é este e-book?', answer: 'Este e-book é um guia completo e simplificado para ajudá-lo(a) a entender o processo de registro de marcas no INPI. Nele, você encontrará orientações práticas, dicas úteis e informações atualizadas para proteger sua marca de forma mais eficaz.' },
  { question: 'Quem deve baixar este e-book?', answer: 'Qualquer pessoa ou empresa interessada em registrar uma marca no Brasil. Se você é empreendedor(a), gestor(a) de uma startup, ou quer fortalecer a identidade do seu negócio, este e-book foi feito para você.' },
  { question: 'Qual é o conteúdo abordado no e-book?', answer: '- Passo a passo para o registro da marca no INPI\n- Dicas para evitar erros comuns e economizar tempo\n- Entendimento dos principais requisitos legais\n- Orientações sobre como manter sua marca protegida a longo prazo\n- Tendências e atualizações sobre o registro de marcas' },
  { question: 'Preciso de conhecimento prévio para entender o conteúdo?', answer: 'Não. O e-book foi elaborado de maneira simples e direta, permitindo que mesmo quem não possui conhecimento prévio sobre registro de marcas possa compreender facilmente o processo.' },
  { question: 'O e-book substitui a contratação de um profissional especializado?', answer: 'O e-book oferece diretrizes e dicas valiosas, mas não substitui o trabalho de um advogado ou agente especializado em propriedade intelectual. Caso seu caso seja mais complexo, recomendamos buscar aconselhamento profissional.' },
  { question: 'O conteúdo do e-book é atualizado?', answer: 'Nosso objetivo é manter o e-book atualizado com as últimas informações disponíveis, incluindo mudanças nas normas do INPI e em tendências de registro de marcas. Verifique periodicamente se há novas versões disponíveis.' },
]
</script>
