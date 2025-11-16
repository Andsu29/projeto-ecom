// src/boot/loading.js
import { Loading, QSpinner } from "quasar";

export default () => {
  Loading.setDefaults({
    spinner: QSpinner, // ícone padrão do spinner
    spinnerColor: "orange", // cor do spinner
    spinnerSize: 50, // tamanho do spinner
    message: "Carregando...", // mensagem padrão
    messageColor: "white",
    backgroundColor: "grey-9",
    delay: 400, // tempo padrão antes de aparecer
  });
};
