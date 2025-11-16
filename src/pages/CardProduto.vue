<template>
  <q-card class="my-card" flat bordered>
    <router-link :to="{ name: 'produto', params: { id } }">
      <div class="imagem">
        <q-img class="imagem" :src="produto.imagem_url" />
      </div>
      <q-card-section>
        <div class="titulo text-h5 q-mt-sm q-mb-xs">
          {{ produto.titulo.slice(0, 20) }}
        </div>
        <div class="text-caption text-grey">
          {{ produto.descricao.slice(0, 35) }}...
        </div>
        <div class="preco text-h6 q-mt-md q-mb-xs">R$ {{ produto.preco }}</div>
      </q-card-section>
    </router-link>
  </q-card>
</template>

<script setup>
defineProps({
  produto: Object,
  id: Number,
});
</script>

<style scoped>
.imagem {
  width: 100%;
  height: 300px;
  object-fit: contain;
  background-color: #f9f9f9;
}
.my-card {
  width: 300px;
}
.my-card:hover {
  scale: 1.02;
  transition: 0.3s;
}
.titulo {
  color: #242424;
}
.preco {
  color: #cb6161;
}
</style>
