// src/composables/useLoading.js
import { useQuasar } from "quasar";

export function useLoading() {
  const $q = useQuasar();

  const show = (message = "Carregando...") => $q.loading.show({ message });
  const hide = () => $q.loading.hide();

  return { show, hide };
}
