<template>
  <div class="w-full bg-white p-4 rounded shadow-md box-border text-gray-800">
    <h4 class="text-lg font-semibold bg-[#1ec9a4] text-white py-1 px-4 rounded mb-4 text-center">
      📅 Xestión de Citas 🩺
    </h4>

    <!-- Formulario para crear ou modificar unha cita -->
    <form
      class="w-full flex flex-col gap-3.5 mb-6"
      @submit.prevent="guardarCita"
    >
      <!-- Primeira fila: ID, DNI Paciente, Nome Doctor e ID Doctor -->
      <div class="flex flex-col md:flex-row gap-2.5 w-full items-stretch md:items-center">
        <div class="flex items-center gap-1 flex-1">
          <label class="w-20 shrink-0 text-sm font-semibold text-gray-700">ID Cita:</label>
          <input
            v-model="novaCita._id"
            type="text"
            placeholder="ID cita"
            disabled
            aria-label="ID da cita"
            class="flex-1 px-3 py-1 text-sm border border-gray-300 text-center rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed box-border"
          >
        </div>
        <div class="flex items-center gap-1 flex-1">
          <label class="w-20 shrink-0 text-sm font-semibold text-gray-700">Paciente:</label>
          <input
            v-model="novaCita.pacienteDNI"
            type="text"
            placeholder="DNI do paciente"
            readonly
            aria-label="DNI do paciente"
            class="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-xl bg-gray-50 focus:outline-none text-center box-border"
          >
        </div>
        <div class="flex items-center gap-2 flex-1">
          <label class="w-16 shrink-0 text-sm font-semibold text-gray-700">Doctor:</label>
          <input
            :value="nomeDoc"
            placeholder="Nombre Doctor"
            readonly
            aria-label="Doctor seleccionado"
            class="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-xl bg-gray-50 focus:outline-none text-center box-border"
          >
        </div>
        <div class="flex items-center gap-2 flex-1">
          <label class="w-16 shrink-0 text-xs font-semibold text-gray-700">ID Doctor:</label>
          <input
            v-model="novaCita.doctorId"
            placeholder="ID Doctor"
            readonly
            aria-label="Doctor seleccionado"
            class="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-xl bg-gray-50 focus:outline-none text-center box-border"
          >
        </div>
      </div>

      <!-- Terceira fila: Data, Hora, Motivo, Estado e Limpar -->
      <div class="flex flex-col md:flex-row gap-2.5 w-full items-stretch md:items-center">
        <div class="flex items-center gap-2 flex-1">
          <label class="ml-1 mr-4 shrink-0 px-2 text-sm font-semibold text-gray-700">Fecha:</label>
          <input
            v-model="novaCita.fecha"
            type="date"
            required
            aria-label="Data da cita"
            class="flex-1 px-3 py-1 text-sm text-center border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
        </div>
        <div class="flex items-center gap-1 flex-1 md:flex-initial md:w-40">
          <label class="mr-2 ml-2 shrink-0 text-sm font-semibold text-gray-700">Hora:</label>
          <input
            v-model="novaCita.hora"
            type="time"
            required
            aria-label="Hora da cita"
            class="flex-1 px-3 py-1 text-sm text-center border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
        </div>

        <div class="flex-1 md:flex-2">
          <input
            v-model="novaCita.motivo"
            type="text"
            placeholder="Motivo da cita"
            required
            class="w-full ml-2 px-4 py-1 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
        </div>

        <!-- Novo campo: Prezo da consulta -->
        <div class="flex items-center gap-2 flex-1 md:flex-initial md:w-36 ml-2">
          <label class="text-sm font-semibold text-gray-700">Tarifa:</label>
          <input
            v-model.number="novaCita.tarifa"
            type="number"
            step="0.01"
            placeholder="0.00"
            required
            aria-label="Prezo da consulta"
            class="w-full px-3 py-1 text-sm text-center border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
        </div>

        <div class="flex-1 ml-2 md:flex-initial md:w-40">
          <select
            v-model="novaCita.estado"
            required
            aria-label="Estado da cita"
            class="w-full px-3 py-1 text-sm border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent box-border transition-all"
          >
            <option value="pendente">
              Pendente
            </option>
            <option value="confirmada">
              Confirmada
            </option>
            <option value="realizada">
              Realizada
            </option>
            <option value="cancelada">
              Cancelada
            </option>
          </select>
        </div>
        <button
          type="button"
          class="w-12 h-10 flex items-center justify-center text-lg border border-green-500 rounded-xl bg-green-50 hover:bg-green-200 cursor-pointer transition-colors shrink-0 self-center md:self-auto"
          title="Limpar formulario"
          aria-label="Limpar formulario"
          @click="limpiaFormcita"
        >
          🧹
        </button>
      </div>

      <!-- Cuarta fila dividida: Diagnóstico e Tratamento -->
      <div class="flex flex-col md:flex-row gap-2.5 w-full">
        <div class="flex-1">
          <textarea
            v-model="novaCita.diagnostico"
            placeholder="Diagnóstico"
            aria-label="Diagnóstico"
            class="w-full px-3 py-1 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent min-h-[75px] resize-y box-border transition-all"
          />
        </div>
        <div class="flex-1">
          <textarea
            v-model="novaCita.tratamento"
            placeholder="Tratamento"
            aria-label="Tratamento"
            class="w-full px-3 py-1 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1ec9a4] focus:border-transparent min-h-[75px] resize-y box-border transition-all"
          />
        </div>
      </div>

      <!-- Botones de Acción: Gardar/Modificar e Imprimir al lado -->
      <div class="flex justify-center items-center gap-3 w-full my-1">
        <button
          type="submit"
          class="w-30 px-7 py-1 rounded-xl font-medium border-2 border-[#1bb191] bg-[#f0f3f7] hover:bg-[#c8eacf] transition-colors cursor-pointer disabled:bg-gray-200 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed disabled:opacity-70"
          :disabled="
            novaCita.pacienteDNI === '' ||
              novaCita.doctorId === '' ||
              novaCita.fecha === '' ||
              novaCita.hora === '' ||
              novaCita.motivo.trim() === ''
          "
        >
          {{ editando ? "Modificar" : "Gardar" }}
        </button>

        <!-- Botón de Imprimir (Printer) con jsPDF -->
        <button
          type="button"
          class="w-30 px-7 py-1 rounded-xl border-2 border-blue-500 bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors cursor-pointer flex items-center justify-center shadow-sm"
          title="Imprimir cita seleccionada"
          aria-label="Imprimir cita seleccionada"
          :disabled="!editando && !novaCita.fecha"
          @click="imprimirCitaSeleccionada"
        >
          🖨️  Cita
        </button>
      </div>
    </form>

    <!-- Listaxe de citas e Checkbox alineado á dereita -->
    <div class="flex flex-col md:flex-row justify-between items-center bg-[#1ec9a4] text-white py-1 px-4 rounded mb-4 gap-2">
      <h4 class="text-lg font-semibold flex items-center">
        <span>📋 Listaxe de Citas </span>
        <span class="text-red-200 ml-2"> {{ listarTodas ? "(Todas)" : nomePac || (nomeDoc ? `Dr. ${nomeDoc}` : "") }} </span>
      </h4>

      <div class="flex items-center gap-3 ml-auto">
        <div class="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-lg">
          <label
            for="listarTodas"
            class="text-sm font-medium cursor-pointer"
          >Listar Citas</label>
          <input 
            id="listarTodas" 
            v-model="listarTodas" 
            type="checkbox" 
            class="w-4 h-4 cursor-pointer accent-[#1bb191]"
          >
        </div>
      </div>
    </div>

    <div
      v-if="citas.length > 0"
      class="overflow-x-auto w-full"
    >
      <table class="w-full min-w-[750px] border-collapse border border-gray-200 text-xs md:text-sm">
        <thead>
          <tr class="bg-gray-50 text-gray-700">
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              ID
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold">
              Paciente (DNI)
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold">
              Doctor
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold">
              Especialidad
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              Data
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              Hora
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold">
              Motivo
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              Prezo
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              Estado
            </th>
            <th class="border border-gray-200 p-2.5 text-center font-semibold whitespace-nowrap">
              Accións
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(cita, index) in citas"
            :key="cita._id"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="border border-gray-200 p-2.5 text-center">
              {{ index + 1 }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center font-medium">
              {{ cita.pacienteDNI }}
            </td>
            <td class="border border-gray-200 p-2.5 text-left">
              {{ cita.apeldoc }}
            </td>
            <td class="border border-gray-200 p-2.5 text-left">
              {{ cita.espedoc }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center whitespace-nowrap">
              {{ formatearFecha(cita.fecha) }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center whitespace-nowrap">
              {{ cita.hora }}
            </td>
            <td class="border border-gray-200 p-2.5 text-left">
              {{ cita.motivo }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center font-semibold">
              {{ cita.tarifa ? cita.tarifa.toFixed(2) + ' €' : '0.00 €' }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center whitespace-nowrap capitalize">
              {{ cita.estado }}
            </td>
            <td class="border border-gray-200 p-2.5 text-center whitespace-nowrap">
              <button
                type="button"
                title="Editar"
                aria-label="Editar cita"
                class="mr-1.5 px-2 py-1 border border-gray-300 rounded bg-white hover:bg-[#e8f8f3] cursor-pointer transition-colors text-sm"
                @click="editarCita(index)"
              >
                ✏️
              </button>
              <button
                type="button"
                title="Eliminar"
                aria-label="Eliminar cita"
                class="px-2 py-1 border border-gray-300 rounded bg-white hover:bg-red-50 cursor-pointer transition-colors text-sm"
                @click="eliminarCita(index)"
              >
                🗑️
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p
      v-else
      class="text-gray-500 text-center py-4"
    >
      Non hai citas cargadas ou falla a conexión coa BBDD.
    </p>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from "vue";
import { usepacienteStore } from "../store/pacienteStore.js";
import { usedoctorStore } from "../store/doctorStore.js"

import {
  getCitas,
  saveCita,
  modifyCita,
  deleteCita,
} from "../api/citas.js";

import { alertaExito, alertaInfo } from "../utils/alertas.js";
import { generarPDF } from "../utils/pdf.js"; // Ajusta a ruta segundo onde teñas a túa función PDF

const citasOriginales = ref([]);
const editando = ref(false);
const listarTodas = ref(false);

const pacienteStore = usepacienteStore()
const doctorStore = usedoctorStore()

const novaCita = reactive({
  _id: "",
  pacienteDNI: "",
  doctorId: "",
  fecha: "",
  hora: "",
  motivo: "",
  estado: "pendente",
  diagnostico: "",
  tratamento: "",
  tarifa: 0,
});

const nomePac = ref('')
const nomeDoc = ref('')

onMounted(async () => {
  novaCita.pacienteDNI = pacienteStore.dnipac || ""
  nomePac.value = pacienteStore.apelpac || ""
  nomeDoc.value = doctorStore.apellido || ""
  novaCita.doctorId = doctorStore.id || ""
  await cargarDatos()
});

async function cargarDatos() {
  try {
    // Cargar todas as citas desde a API
    citasOriginales.value = await getCitas(); 
  } catch (error) {
    console.error("Erro ao cargar os datos:", error);
  }
}

function compararCitasDesc(a, b) {
  const fechaA = Date.parse(a.fecha) || 0;
  const fechaB = Date.parse(b.fecha) || 0;

  if (fechaB !== fechaA) {
    return fechaB - fechaA;
  }

  return String(b.hora || "").localeCompare(String(a.hora || ""));
}

const citas = computed(() => {
  const dniBusqueda = String(novaCita.pacienteDNI || "").trim();
  const doctorIdBusqueda = String(novaCita.doctorId || "").trim();

  let resultado;
  if (listarTodas.value) {
    resultado = [...citasOriginales.value];
  } else if (!dniBusqueda && !doctorIdBusqueda) {
    return [];
  } else {
    resultado = citasOriginales.value.filter(cita => {
      const dniCita = String(cita.pacienteDNI?._id ?? cita.pacienteDNI ?? "").trim();
      const doctorCita = String(cita.doctorId?._id ?? cita.doctorId ?? "").trim();

      if (dniBusqueda && dniCita !== dniBusqueda) {
        return false;
      }

      if (doctorIdBusqueda && doctorCita !== doctorIdBusqueda) {
        return false;
      }

      return true;
    });
  }

  return resultado.sort(compararCitasDesc);
});

async function guardarCita() {
  try {
    if (editando.value) {
      await modifyCita(novaCita._id, { ...novaCita });
      alertaExito("Cita modificada");
    } else {
      await saveCita({ ...novaCita });
      alertaExito("Cita gardada");
    }
    await cargarDatos();
  } catch (error) {
    console.error("Erro ao gardar a cita:", error);
  }
}

function editarCita(index) {
  const cita = citas.value[index];

  const pacienteDNI = cita.pacienteDNI?._id ?? cita.pacienteDNI;
  const doctorId = cita.doctorId?._id ?? cita.doctorId;

  Object.assign(novaCita, {
    _id: cita._id,
    pacienteDNI,
    doctorId,
    fecha: cita.fecha,
    hora: cita.hora,
    motivo: cita.motivo,
    estado: cita.estado,
    diagnostico: cita.diagnostico ?? "",
    tratamento: cita.tratamento ?? "",
    tarifa: cita.tarifa ?? 0,
  });
  nomeDoc.value = cita.apeldoc || "";
  editando.value = true;
}

async function eliminarCita(index) {
  const cita = citas.value[index];

  try {
    await deleteCita(cita._id);
    alertaInfo("Cita eliminada");
    await cargarDatos();
  } catch (error) {
    console.error("Erro ao eliminar a cita:", error);
  }
}

function limpiaFormcita() {
  Object.assign(novaCita, {
    _id: "",
    pacienteDNI: "",
    doctorId: "",
    fecha: "",
    hora: "",
    motivo: "",
    estado: "pendente",
    diagnostico: "",
    tratamento: "",
    tarifa: 0,
  });
  // Limpiar las variables independientes
  doctorStore.apellido = "";
  nomeDoc.value = "";
  doctorStore.id = "";
  nomePac.value = "";
  pacienteStore.dnipac = "";
  pacienteStore.apelpac = "";
  editando.value = false;
  cargarDatos();
}

// Función que xera o PDF utilizando a túa función auxiliar
function imprimirCitaSeleccionada() {
  const titulo = "Detalle da Cita Médica";
  const cabeceras = ["Paciente (DNI)", "Médico", "Especialidade", "Data", "Hora", "Prezo"];
  
  const filas = [
    [
      novaCita.pacienteDNI,
      nomeDoc.value || "Descoñecido",
      citas.value.find(c => c._id === novaCita._id)?.espedoc || "Xeral",
      formatearFecha(novaCita.fecha),
      novaCita.hora,
      `${Number(novaCita.tarifa || 0).toFixed(2)} €`
    ]
  ];

  generarPDF(titulo, cabeceras, filas, `cita_${novaCita.pacienteDNI || 'detalles'}.pdf`);
}

function formatearFecha(fecha) {
  if (!fecha) return "";
  return new Date(fecha).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
</script>