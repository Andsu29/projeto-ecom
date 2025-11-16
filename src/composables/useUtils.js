import { api, api_erp } from "src/boot/axios";

export function buscaProdutos() {
  return api
    .get("/produtos")
    .then((r) => {
      return r.data;
    })
    .catch((erro) => {
      console.error("Erro ao buscar produtos:", erro);
      return [];
    });
}

export function buscaProdutosPorCategoria(categoria) {
  return api
    .get("/produtos")
    .then((r) => {
      return r.data.filter((p) => p.categoria == categoria);
    })
    .catch((erro) => {
      console.error("Erro ao buscar produto:", erro);
      return [];
    });
}

// Função para ser executada quando o pagamento ser efetuado ou aprovado na pagina de checkout
export function atualizaEstoqueProduto(id, qtd) {
  return api_erp.post(`/atualiza_estoque/${id}`, { qtd_estoque: qtd });
}

export function cadastrarUsuario(username, email, password) {
  return api.post("/register/", {
    username: username,
    email: email,
    password: password,
  });
}
