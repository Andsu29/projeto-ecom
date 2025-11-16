import { createPinia } from "pinia";
import piniaPersistedstate from "pinia-plugin-persistedstate";

export default function (/* { ssrContext } */) {
  const pinia = createPinia();
  pinia.use(piniaPersistedstate);

  return pinia;
}
