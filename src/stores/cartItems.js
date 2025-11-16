import { defineStore } from "pinia";
import { Notify } from "quasar";

export const useCartStore = defineStore("cart", {
  state: () => ({
    itens: [],
  }),
  getters: {
    total() {
      return this.itens.reduce((acc, item) => acc + item.preco * item.qtd, 0);
    },
    totalItens() {
      return this.itens.reduce((acc, item) => acc + item.qtd, 0);
    },
  },
  actions: {
    adicionarAoCarrinho(produto) {
      const existente = this.itens.find((item) => item.id === produto.id);
      if (existente) {
        existente.qtd += 1;

        Notify.create({
          type: "info",
          message: `Mais 1 unidade de "${produto.titulo}" adicionada ao carrinho.`,
          color: "primary",
          position: "top-right",
          timeout: 300,
        });
      } else {
        this.itens.push({ ...produto, qtd: 1 });

        Notify.create({
          type: "positive",
          message: `"${produto.titulo}" adicionado ao carrinho!`,
          color: "green-5",
          position: "top-right",
          timeout: 300,
        });
      }
    },
    removerDoCarrinho(id) {
      const item = this.itens.find((i) => i.id === id);
      this.itens = this.itens.filter((item) => item.id !== id);

      Notify.create({
        type: "negative",
        message: `"${item?.titulo || "Item"}" removido do carrinho.`,
        color: "red-5",
        position: "top-right",
        timeout: 300,
      });
    },
    limparCarrinho() {
      this.itens = [];

      Notify.create({
        type: "warning",
        message: "Carrinho esvaziado.",
        color: "orange-5",
        position: "top",
        timeout: 300,
      });
    },
  },
  persist: true,
});
