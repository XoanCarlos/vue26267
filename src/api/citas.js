import axios from "axios";
import { getDoctores } from "./doctores.js"

const API_URL = "http://localhost:3000/api/citas";

async function enriquecerCitasConDoctor(citas) {
  const doctores = await getDoctores();

  return citas.map(cita => {
    const doctorId = cita.doctorId?._id ?? cita.doctorId;
    const doctor = doctores.find(doc => doc._id === doctorId);

    return {
      ...cita,
      nomedoc: doctor?.nomedoc || "",
      apeldoc: doctor?.apeldoc || "",
      espedoc: doctor?.espedoc || ""
    };
  });
}

// Obtener citas de un paciente (opcionalmente filtradas por doctorId)
export async function getCitasPaciente(dnipac, doctorId) {

  const respuesta = await axios.get(`${API_URL}/${dnipac}`, {
    params: doctorId ? { doctorId } : {},
  });

  const citas = doctorId
    ? respuesta.data.filter(
        cita => (cita.doctorId?._id ?? cita.doctorId) === doctorId
      )
    : respuesta.data;

  const citasCompletas = await enriquecerCitasConDoctor(citas);
  console.log(citasCompletas);
  return citasCompletas;
}

export async function saveCita(cita) {
  const respuesta = await axios.post(API_URL, cita);
  return respuesta.data;
}

export async function modifyCita(id, cita) {
  const respuesta = await axios.put(`${API_URL}/${id}`, cita);
  return respuesta.data;
}

export async function deleteCita(id) {
  const respuesta = await axios.delete(`${API_URL}/${id}`);
  return respuesta.data;
}

export async function getCitas() {
  const respuesta = await axios.get(API_URL); // GET a http://localhost:3000/api/citas
  return enriquecerCitasConDoctor(respuesta.data);
}