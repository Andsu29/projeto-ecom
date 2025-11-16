<template>
  <q-layout view="hHh lpR fff">
    <q-header class="bg-dark text-grey" reveal height-hint="60">
      <q-toolbar class="GPLAY__toolbar row">
        <router-link class="flex flex-start q-my-md col" to="/">
          <img class="logo" src="../../public/icons/logo3.svg" alt="" />
        </router-link>

        <q-space />

        <q-input
          class="GPL__toolbar-input col"
          dense
          standout="bg-gray"
          v-model="searchStore.term"
          placeholder="Buscar..."
        >
          <template v-slot:prepend>
            <q-icon
              v-if="searchStore.term === ''"
              name="search"
              color="grey-6"
            />
            <q-icon
              v-else
              name="clear"
              color="grey-6"
              class="cursor-pointer"
              @click="searchStore.term = ''"
            />
          </template>
        </q-input>

        <q-space />

        <div class="q-gutter-sm row justify-end items-center no-wrap col">
          <q-btn
            round
            dense
            flat
            color="grey-8"
            size="14px"
            icon="shopping_cart"
            @click="drawerOpen = !drawerOpen"
          >
            <q-badge color="red" text-color="white" floating>
              {{ cart.totalItens }}
            </q-badge>
            <q-tooltip>Carrinho</q-tooltip>
          </q-btn>

          <q-btn dense flat no-wrap>
            <q-icon name="person" size="25px" color="grey-8" />
            <q-icon name="arrow_drop_down" size="16px" />

            <q-menu auto-close>
              <q-list dense>
                <q-item class="GL__menu-link-signed-in" v-if="auth.user">
                  <q-item-section>
                    <div>
                      Bem-vindo <strong>{{ auth.user.username }}</strong>
                    </div>
                  </q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable class="GL__menu-link" v-if="auth.user">
                  <q-item-section>Meu Perfil</q-item-section>
                </q-item>
                <q-item clickable class="GL__menu-link" v-if="auth.user">
                  <q-item-section>Meus produtos</q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable class="GL__menu-link">
                  <q-item-section>Help</q-item-section>
                </q-item>
                <q-item clickable class="GL__menu-link" v-if="auth.user">
                  <q-item-section @click="logout">Sair</q-item-section>
                </q-item>
                <q-item
                  clickable
                  class="GL__menu-link"
                  @click="router.push('/login')"
                  v-else
                >
                  <q-item-section>Login</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
      </q-toolbar>
      <q-tabs align="center" dense>
        <q-route-tab to="/feminino" label="Feminino" />
        <q-route-tab to="/masculino" label="Masculino" />
        <q-route-tab to="/infantil" label="Infantil" />
        <q-route-tab to="/calcados" label="Calçados" />
        <q-route-tab to="/cameba" label="Cameba" />
        <q-route-tab to="/acessorios" label="Acessórios" />
      </q-tabs>
    </q-header>

    <q-drawer
      v-model="drawerOpen"
      side="right"
      overlay
      bordered
      :width="larguraNumber"
    >
      <div
        style="
          padding: 16px;
          display: flex;
          flex-direction: column;
          height: 100%;
        "
      >
        <h5>Meu Carrinho</h5>
        <hr />

        <div style="flex-grow: 1; overflow-y: auto">
          <div v-if="cart.itens.length === 0" class="text-center q-mt-md">
            Seu carrinho está vazio
          </div>

          <q-list v-else>
            <template v-for="(item, index) in cart.itens" :key="item.id">
              <q-item clickable>
                <q-item-section avatar>
                  <q-img
                    :src="item.imagem_url"
                    style="width: 60px; height: 60px"
                    :ratio="1"
                    contain
                  />
                </q-item-section>

                <q-item-section>
                  <div class="text-weight-bold">{{ item.titulo }}</div>
                  <div>Qtd: {{ item.qtd }}</div>
                  <div>Preço: R$ {{ (item.preco * item.qtd).toFixed(2) }}</div>
                </q-item-section>

                <q-item-section side>
                  <q-btn
                    dense
                    round
                    flat
                    icon="delete"
                    color="negative"
                    @click="cart.removerDoCarrinho(item.id)"
                  />
                </q-item-section>
              </q-item>
              <q-separator v-if="index < cart.itens.length - 1" />
            </template>
          </q-list>
        </div>

        <div style="margin-top: 12px">
          <hr />
          <div class="q-mt-md text-h6">
            Total: R$ {{ cart.total.toFixed(2) }}
          </div>
          <q-btn
            color="primary"
            class="full-width q-mt-md"
            label="Finalizar Compra"
          />
        </div>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer elevated class="bg-dark text-grey text-center">
      <q-toolbar>
        <q-toolbar-title class="text-center text-caption">
          <div>E-commerce. Alguns direitos reservados.</div>
        </q-toolbar-title>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script>
import { ref } from "vue";
import { useCartStore } from "src/stores/cartItems";
import { useAuthStore } from "src/stores/auth";
import { useRouter } from "vue-router";
import { useSearchStore } from "src/stores/searchStore";

export default {
  setup() {
    const drawerOpen = ref(false);
    const cart = useCartStore();
    const larguraNumber = 300;
    const auth = useAuthStore();
    const router = useRouter();
    const searchStore = useSearchStore();

    function logout() {
      cart.$state.itens = [];
      auth.logout();
      router.push("/");
    }

    return {
      drawerOpen,
      cart,
      larguraNumber,
      auth,
      router,
      searchStore,
      logout,
    };
  },
};
</script>

<style lang="sass" scoped>
.logo
  width: 50px
  height: auto

.GPLAY
  &__toolbar
    height: 60px

  &__logo
    width: 183px
    height: 39px

  &__toolbar-input-container
    min-width: 100px
    width: 55%

  &__toolbar-input-btn
    border-radius: 0
    max-width: 60px
    width: 100%

  &__drawer-link

    .q-item__section--avatar
      margin: -8px 0 -8px -16px
      padding: 8px 0 8px 16px

    .q-item__section--main
      margin: -8px -16px -8px 16px
      padding: 8px 16px 8px 2px
      font-size: 18px
      font-weight: 300

    &--apps, &--movies, &--music, &--books, &--devices
      background: #f5f5f5!important
      &:hover
        color: #eee !important

    &--apps:hover
      background: #43a047!important

    &--movies:hover
      background: #e53935!important

    &--music:hover
      background: #fb8c00!important

    &--books:hover
      background: #1e88e5!important

    &--devices:hover
      background: #546e7a!important

  &__drawer-item
    padding: 6px 12px 6px 23px

  &__sticky
    min-height: 49px
    border-bottom: 1px solid rgba(0,0,0,0.12)

  &__sticky-help
    border: 1px solid #ccc
    padding-left: 8px
    padding-right: 8px

  &__sticky-settings
    padding-left: 17px
    padding-right: 17px
    border: 1px solid #ccc

.GPL

  &__toolbar
    height: 64px

  &__toolbar-input
    width: 40%

  &__drawer-item
    line-height: 24px
    border-radius: 0 24px 24px 0
    margin-right: 12px

    .q-item__section--avatar
      padding-left: 12px
      .q-icon
        color: #5f6368

    .q-item__label:not(.q-item__label--caption)
      color: #3c4043
      letter-spacing: .01785714em
      font-size: .875rem
      font-weight: 500
      line-height: 1.25rem

    &--storage
      border-radius: 0
      margin-right: 0
      padding-top: 24px
      padding-bottom: 24px

  &__side-btn
    &__label
      font-size: 12px
      line-height: 24px
      letter-spacing: .01785714em
      font-weight: 500

.GPL__toolbar-input ::v-deep(.q-field__native::placeholder)
  color: #9e9e9e
  opacity: 1

// .GPL__toolbar-input ::v-deep(.q-field__control)
//   box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08)
//   border: 1px solid #9e9e9e
//   border-radius: 4px
</style>
