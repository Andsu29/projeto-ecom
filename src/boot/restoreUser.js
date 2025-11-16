import { boot } from "quasar/wrappers";
import { useAuthStore } from "src/stores/auth";
import { api } from "src/boot/axios";

export default boot(async () => {
  const auth = useAuthStore();
  const token = localStorage.getItem("access_token");

  if (token && !auth.user) {
    try {
      const me = await api.get("/me/");
      auth.setUser(me.data);
    } catch {
      auth.logout();
    }
  }
});
