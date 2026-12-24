<template>
  <section class="py-12 xl:py-16" aria-labelledby="bento-heading">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <h2 id="bento-heading" class="text-3xl font-extrabold mb-3 text-heading">
          O que você vai aprender
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        <article v-for="item in items" :key="item.title" class="bento-card p-6">
          <h3 class="text-lg font-bold mb-2 text-heading">{{ item.title }}</h3>
          <p class="text-muted text-sm leading-relaxed">{{ item.body }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    title: 'Como pesquisar',
    body: 'Como pesquisar se o seu nome já está registrado, antes de investir em logo, site e embalagem.',
  },
  {
    title: 'Como escolher a classe certa',
    body: 'Como escolher a classe certa para o seu produto ou serviço, e por que isso muda a sua proteção.',
  },
  {
    title: 'Como montar e enviar o pedido',
    body: 'Como montar e enviar o pedido no INPI, etapa por etapa.',
  },
  {
    title: 'Quais prazos e taxas acompanhar',
    body: 'Quais prazos e taxas acompanhar, e onde conferir os valores atualizados.',
  },
  {
    title: 'O que fazer depois do deferimento',
    body: 'O que fazer depois do deferimento, para manter a marca protegida.',
  },
  {
    title: 'O que fazer se o pedido for negado',
    body: 'O que fazer se o pedido for negado, e quais caminhos ainda existem.',
  },
]
</script>
