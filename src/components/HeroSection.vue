<template>
  <header class="pt-28 pb-12 xl:pt-32 xl:pb-16">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div class="text-center lg:text-left">
          <div class="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
            <span v-for="pill in SPEC_PILLS" :key="pill" class="spec-pill">{{ pill }}</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-extrabold mb-5 leading-tight text-heading">
            Sua marca registrada no INPI, passo a passo
          </h1>
          <figure class="lg:hidden relative w-48 mx-auto my-6">
            <picture>
              <source srcset="/assets/img/ebook-cover.webp" type="image/webp" />
              <img
                src="/assets/img/ebook-cover.jpg"
                alt="Capa da 2ª edição: Como Registrar Sua Marca Quase Sozinho, de Wladimir Silva Junior"
                class="relative w-full h-auto object-contain rounded-xl border border-theme shadow-2xl"
                width="938"
                height="1500"
              />
            </picture>
          </figure>
          <p class="text-lg text-body mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Um guia direto, escrito para empreendedores que nunca fizeram um registro: da pesquisa do nome ao certificado, sem juridiquês.
          </p>
          <div class="flex justify-center lg:justify-start">
            <AmazonCta align="responsive" />
          </div>
        </div>
        <div class="hidden lg:flex justify-end">
          <figure class="relative w-80">
            <div class="absolute -inset-4 rounded-3xl bg-[var(--badge-bg)] blur-xl" aria-hidden="true"></div>
            <picture>
              <source srcset="/assets/img/ebook-cover.webp" type="image/webp" />
              <img
                src="/assets/img/ebook-cover.jpg"
                alt="Capa da 2ª edição: Como Registrar Sua Marca Quase Sozinho, de Wladimir Silva Junior"
                class="relative w-full h-auto object-contain rounded-xl border border-theme shadow-2xl"
                width="938"
                height="1500"
              />
            </picture>
          </figure>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import AmazonCta from './AmazonCta.vue'
import { SPEC_PILLS } from '../data/product.js'
</script>
