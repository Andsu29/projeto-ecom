<template>
  <q-page class="flex flex-center">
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
      <p>Nenhum produto encontrado</p>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import CardProduto from "../pages/CardProduto.vue";
import { buscaProdutosPorCategoria } from "../composables/useUtils";
import { computed } from "vue";
import { useSearchStore } from "src/stores/searchStore";
import { useRoute } from "vue-router";
import { watch } from "vue";
import { useLoading } from "src/composables/useLoading";

const { show, hide } = useLoading();
const produtos = ref([]);
const searchStore = useSearchStore();
const route = useRoute();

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

async function carregarProdutos(newName) {
  try {
    show("Buscando produtos...");
    produtos.value = await buscaProdutosPorCategoria(newName);
  } finally {
    hide();
  }
}

onMounted(async () => {
  await carregarProdutos(route.name);
});

watch(
  () => route.name,
  async (newName, oldName) => {
    console.log("Rota mudou de", oldName, "para", newName);
    await carregarProdutos(newName);
  },
  { immediate: true }
);
</script>

<style scoped></style>
