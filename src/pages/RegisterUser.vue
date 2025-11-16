<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card
      class="q-pa-lg shadow-2 rounded-borders"
      style="width: 100%; max-width: 400px"
    >
      <q-card-section>
        <div class="text-h5 text-center q-mb-md">Faça seu Cadastro</div>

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
            v-model="email"
            label="Email"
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
            label="Cadastrar"
            type="submit"
            color="primary"
            class="full-width q-mt-sm"
            unelevated
          />
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Notify } from "quasar";
import { useQuasar } from "quasar";
import { cadastrarUsuario } from "src/composables/useUtils";

const $q = useQuasar();

$q.loading.show({
  delay: 400, // ms
});

$q.loading.hide();

const router = useRouter();
const username = ref("");
const email = ref("");
const password = ref("");
const form = ref(null);

function onSubmit() {
  if (form.value.validate()) {
    try {
      cadastrarUsuario(username.value, email.value, password.value);
      Notify.create({
        type: "positive",
        message: "Cadastro realizado com sucesso!",
      });
      router.push("/login");
    } catch {
      Notify.create({
        type: "negative",
        message: "Usuário ou senha inválidos",
      });
    }
  }
}
</script>

<style scoped></style>
