<template>
  <section class="py-12 xl:py-16" aria-labelledby="para-quem-heading">
    <div class="container mx-auto px-4">
      <div class="bento-card p-6 md:p-10 max-w-4xl mx-auto">
        <h2 id="para-quem-heading" class="text-3xl font-extrabold mb-6 text-heading">
          Para quem é
        </h2>
        <ul class="space-y-4 text-body text-base md:text-lg leading-relaxed">
          <li class="flex gap-3">
            <ChevronRight class="text-accent flex-shrink-0 mt-1" :size="18" aria-hidden="true" />
            <span>está abrindo um negócio e quer proteger o nome desde o começo;</span>
          </li>
          <li class="flex gap-3">
            <ChevronRight class="text-accent flex-shrink-0 mt-1" :size="18" aria-hidden="true" />
            <span>já tem uma marca rodando e nunca registrou;</span>
          </li>
          <li class="flex gap-3">
            <ChevronRight class="text-accent flex-shrink-0 mt-1" :size="18" aria-hidden="true" />
            <span>tentou entender o site do INPI e travou nos termos e nas etapas;</span>
          </li>
          <li class="flex gap-3">
            <ChevronRight class="text-accent flex-shrink-0 mt-1" :size="18" aria-hidden="true" />
            <span>quer decidir com segurança se dá para fazer sozinho ou se precisa de um especialista.</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ChevronRight } from 'lucide-vue-next'
</script>
