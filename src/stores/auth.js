import { defineStore } from "pinia";
// import { Notify } from "quasar";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
  }),
  getters: {
    isLogged: (state) => !!state.user,
  },
  actions: {
    setUser(data) {
      this.user = data;
    },
    logout() {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      this.user = null;
    },
  },
  persist: true,
});
