<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-8">
    <div class="w-full justify-center max-w-md mx-auto bg-white p-6 rounded-lg shadow-md box-border text-gray-800 my-10">
      <h2 class="text-xl font-bold text-center text-[#1ca285] mb-2">
        🔐 Acceso ao Sistema - Sanidad Teis 🩺
      </h2>
      <br>

      <!-- Formulario de Acceso -->
      <form
        class="w-full flex flex-col gap-4"
        @submit.prevent="handleLogin"
      >
        <!-- Campo Usuario -->
        <div class="flex flex-col gap-1">
          <input
            id="usuario"
            v-model.trim="usuario"
            type="text"
            placeholder="Introduce o teu DNI ou correo"
            required
            autocomplete="username"
            aria-label="Usuario"
            class="w-full text-center px-3 py-4 text-sm border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
        </div>

        <!-- Campo Contrasinal co botón de mostrar/ocultar -->
        <div class="flex flex-col gap-1">
          <div class="relative flex items-center">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Introduce o contrasinal"
              required
              autocomplete="current-password"
              aria-label="Contrasinal"
              class="w-full text-center px-3 py-4 pr-16 text-sm border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
            >
            <button
              type="button"
              class="absolute right-2 px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer transition-colors"
              aria-label="Alternar visibilidade do contrasinal"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? "🙈" : "👁️" }}
            </button>
          </div>
        </div>

        <!-- Mensaxe de estado/erro -->
        <p
          v-if="mensaje"
          class="text-center text-sm"
          :class="error ? 'text-red-500' : 'text-green-600'"
        >
          {{ mensaje }}
        </p>

        <!-- Botón de Enviar / Entrar -->
        <div class="flex justify-center items-center w-full mt-4">
          <button
            type="submit"
            class="w-50 py-1.5 rounded-xl font-medium border-2 border-[#1bb191] bg-[#f0f3f7] hover:bg-[#c8eacf] transition-colors cursor-pointer text-gray-800 shadow-sm disabled:bg-gray-200 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed disabled:opacity-70"
            :disabled="cargando || usuario.trim() === '' || password.trim() === ''"
            :aria-busy="cargando"
          >
            {{ cargando ? "Accedendo..." : "Acceder" }}
          </button>
        </div>
        <div> 
          <p class="text-center text-sm text-gray-600 mt-6">
            ¿Olvidas tu contraseña? 
            <RouterLink
              to="/#"
              class="text-[#1ca285] font-semibold hover:underline"
            >
              Recuperar contraseña
            </RouterLink>
          </p>
        </div>
        <div>
          <hr>      
          <p class="text-center text-sm text-gray-600 mt-6">
            ¿No tienes cuenta? 
            <RouterLink
              to="/vista-registro"
              class="text-[#1ca285] font-semibold hover:underline"
            >
              Regístrate
            </RouterLink>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { loginUsuario } from "../api/auth";
import { useauthStore } from "../store/authStore";
import { alertaInfo } from "../utils/alertas";

const router = useRouter();
const authStore = useauthStore();

const usuario = ref("");
const password = ref("");
const showPassword = ref(false);
const cargando = ref(false);
const mensaje = ref("");
const error = ref(false);

async function handleLogin() {
  mensaje.value = "";
  error.value = false;

  const usuarioLimpio = usuario.value.trim();
  if (!usuarioLimpio.trim() || !password.value.trim()) {
    error.value = true;
    mensaje.value = "Debes indicar usuario (DNI ou correo) e contrasinal.";
    return;
  }

  cargando.value = true;
  try {
    const data = await loginUsuario({
      usuario: usuarioLimpio,
      password: password.value,
    });

    if (!data?.token) {
      throw new Error("Non se recibiu un token de autenticación válido.");
    }

    authStore.setAuthData({
      dniusu: data.dniusu,
      mailusu: data.mailusu,
      rol: data.rol,
      token: data.token,
    });

    password.value = "";
    alertaInfo("Bienvenido al sistema de Xestión de Sanidade Teis.");
    await router.push("/");

  } catch (err) {
    error.value = true;
    mensaje.value =
      err.response?.data?.message ||
      err.response?.data?.mensaje ||
      err.response?.data?.error ||
      err.message ||
      "Error ao iniciar sesión.";
  } finally {
    cargando.value = false;
  }
}
</script>