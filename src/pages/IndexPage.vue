<template>
  <q-page class="q-pa-none">
    <div class="full-width">
      <BannerCarrossel :banners="meusBanners" />
    </div>
    <h1 class="flex flex-center row items-start titulo">Garanta seu Look!</h1>
    <div class="flex flex-center q-pa-md row items-start q-gutter-md">
      <CardProduto
        v-for="(produto, index) in produtosFiltrados"
        :key="index"
        :produto="produto"
        :id="produto.id"
      />
    </div>

    <div v-if="produtosFiltrados.length === 0" class="text-center q-pa-md">
      <q-icon name="warning" size="md" color="amber" />
      <p>Nenhum produto encontrado com "{{ searchStore.term }}"</p>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import CardProduto from "../pages/CardProduto.vue";
import { buscaProdutos } from "../composables/useUtils";
import BannerCarrossel from "../components/BannerComponent.vue";
import { computed } from "vue";
import { useSearchStore } from "src/stores/searchStore";

const meusBanners = [
  {
    id: 1,
    imagem: "/banner1.jpg",
    titulo: "Semana de Ofertas!",
    descricao: "Descontos imperdíveis até 70% OFF",
  },
  {
    id: 2,
    imagem: "/banner2.jpg",
    titulo: "Nova Coleção 2025",
    descricao: "Chegaram as novidades da estação!",
  },
  {
    id: 3,
    imagem: "/banner3.jpg",
    titulo: "Frete Grátis",
    descricao: "Para todo o Brasil nas compras acima de R$ 199",
  },
];

const produtos = ref([]);
const searchStore = useSearchStore();

const produtosFiltrados = computed(() => {
  const term = searchStore.term?.toLowerCase() || "";

  if (!term) {
    return produtos.value;
  }

  return produtos.value.filter((p) => {
    const titulo = p.titulo?.toLowerCase() || "";
    const categoria = p.categoria?.toLowerCase() || "";
    const descricao = p.descricao?.toLowerCase() || "";

    return (
      titulo.includes(term) ||
      categoria.includes(term) ||
      descricao.includes(term)
    );
  });
});

onMounted(async () => {
  produtos.value = await buscaProdutos();
});
</script>

<style scoped>
.full-width {
  width: 100%;
}
.titulo {
  font-weight: bold;
  color: #cb6161;
}
</style>
