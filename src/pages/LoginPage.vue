<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card
      class="q-pa-lg shadow-2 rounded-borders"
      style="width: 100%; max-width: 400px"
    >
      <q-card-section>
        <div class="text-h5 text-center q-mb-md">Faça seu Login</div>

        <q-form @submit.prevent="onSubmit" ref="form">
          <q-input
            filled
            v-model="username"
            label="Usuário"
            lazy-rules
            required
            prepend-icon="person"
            class="q-mb-md"
          />
          <q-input
            filled
            v-model="password"
            label="Senha"
            type="password"
            lazy-rules
            required
            prepend-icon="lock"
            class="q-mb-md"
          />

          <q-btn
            label="Entrar"
            type="submit"
            color="primary"
            class="full-width q-mt-sm"
            unelevated
          />
        </q-form>
        <div class="text-center q-mt-md">
          <q-btn
            flat
            label="Não tem uma conta? Cadastre-se"
            color="primary"
            class="register-link"
            @click="router.push('/cadastro')"
            style="text-transform: none"
          />
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { api } from "boot/axios";
import { Notify } from "quasar";
import { useAuthStore } from "stores/auth";
import { useQuasar } from "quasar";

const $q = useQuasar();

$q.loading.show({
  delay: 400, // ms
});

$q.loading.hide();

const router = useRouter();
const username = ref("");
const password = ref("");
const form = ref(null);
const auth = useAuthStore();

async function login(username, password) {
  try {
    // Pega o token
    const response = await api.post("token/", { username, password });
    const { access, refresh } = response.data;

    // Armazena no storage
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);

    // define o token no cabeçalho por padrão, a partir disso todas as requisições vão usar o token
    api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

    // com o token no cabeçalho é enviado um get para a api para pegar o usuario registrado no token
    const me = await api.get("/me/"); // agora está autenticado
    const user = me.data;
    auth.setUser(user);

    Notify.create({
      type: "positive",
      message: "Login realizado com sucesso!",
    });

    router.push("/");
  } catch {
    Notify.create({
      type: "negative",
      message: "Usuário ou senha inválidos",
    });
  }
}

function onSubmit() {
  if (form.value.validate()) {
    login(username.value, password.value);
  }
}
</script>

<style scoped></style>
