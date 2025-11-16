<template>
  <q-page class="q-pa-md">
    <q-skeleton v-if="!produto.id" type="rect" height="300px" />

    <div v-else class="row q-col-gutter-xl">
      <!-- Imagem principal -->
      <div class="col-12 col-md-6">
        <q-img
          :src="
            produto.imagem_url ||
            'https://via.placeholder.com/400x400?text=Produto'
          "
          class="rounded-borders"
          style="max-height: 600px"
          contain
        />
      </div>

      <!-- Detalhes do Produto -->
      <div class="col-12 col-md-6">
        <div class="text-h5">{{ produto.titulo }} {{ produto.cor }}</div>
        <div class="text-subtitle2 text-grey-7">{{ produto.categoria }}</div>
        <div class="text-h6 preco q-my-sm">R$ {{ produto.preco }}</div>

        <q-badge
          :color="produto.qtd_estoque > 0 ? 'green' : 'red'"
          class="q-mb-md"
        >
          {{ produto.qtd_estoque > 0 ? "Disponível" : "Indisponível" }}
        </q-badge>

        <q-separator class="q-my-md" />

        <div class="q-mb-md">{{ produto.descricao }}</div>

        <!-- Botões -->
        <div class="row q-gutter-md q-mt-md">
          <q-btn
            class="botao-add"
            label="Adicionar ao Carrinho"
            color="primary"
            icon="add_shopping_cart"
            :disable="produto.qtd_estoque <= 0 || desabilitaBtn"
            @click="adicionarAoCarrinho(produto)"
          />

          <q-btn
            class="botao-pag"
            label="Comprar Agora"
            color="deep-orange"
            icon="shopping_bag"
            unelevated
            glossy
            :disable="produto.qtd_estoque <= 0"
            @click="handleComprar"
          >
            <q-tooltip v-if="auth.user == null">
              Faça login para comprar
            </q-tooltip>
          </q-btn>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useRoute } from "vue-router";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useCartStore } from "src/stores/cartItems";
import { useAuthStore } from "src/stores/auth";
import { useRouter } from "vue-router";
import { Notify } from "quasar";
import { useLoading } from "src/composables/useLoading";

const { show, hide } = useLoading();
const route = useRoute();
const id = route.params.id;
const produto = ref([]);
const cart = useCartStore();
const auth = useAuthStore();
const router = useRouter();
let qtdProduto = ref(0);
let desabilitaBtn = ref(false);

async function buscaProdutos(id) {
  show("Buscando produtos...");
  api.get(`/produtos/${id}`).then((r) => {
    produto.value = r.data;
    hide();
  });
}

function handleComprar() {
  if (auth.user == null) {
    Notify.create({
      message: "Você precisa estar logado para comprar.",
      color: "secondary",
      icon: "warning",
      position: "top-right",
    });
    router.push("/login");
  } else {
    console.log("Sem página de checkout");
  }
}

function adicionarAoCarrinho(item) {
  if (auth.user == null) {
    Notify.create({
      message: "Faça login para adicionar ao carrinho.",
      color: "secondary",
      icon: "warning",
      position: "top-right",
      timeout: 300,
    });
    router.push("/login");
  } else {
    qtdProduto.value += 1;
    if (qtdProduto.value === produto.value.qtd_estoque) {
      desabilitaBtn.value = true;
      Notify.create({
        message: "Limite do estoque atingido.",
        color: "secondary",
        icon: "warning",
        position: "top-right",
        timeout: 300,
      });
    }
    cart.adicionarAoCarrinho(item);
  }
}

onMounted(() => {
  buscaProdutos(id);
});
</script>

<style>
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
.rounded-borders {
  border-radius: 12px;
}
.botao-add:hover {
  color: #52d0f0;
}
.botao-pag:hover {
  color: #f17650;
}
</style>
