import express from "express";
import fs from "fs";
import cors from "cors"; //evita bloqueos entre servidores
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import Usuario from "./modelos/Usuario.js";
import pacientesRutas from './rutas/pacientes.rutas.js';
import doctoresRutas from './rutas/doctores.rutas.js'; 
import citasRutas from './rutas/citas.rutas.js';
import empleoRutas from './rutas/empleo.rutas.js';  //no incluir de momento, no se usa
import authRutas from './rutas/usuarios.rutas.js'


// Creamos la aplicación Express
const app = express();
app.use(cors());
app.use(express.json()); //para que pueda leer json
app.use('/api/pacientes', pacientesRutas); //usa el modelo de paciente y funciones
app.use('/api/doctores', doctoresRutas); //usa el modelo de doctor y funciones
app.use('/api/citas', citasRutas);
app.use('/api/empleo', empleoRutas); //no incluir de momento, no se usa
app.use('/api/auth', authRutas ); //usa el modelo de usuario y funciones

//USA EL PUERTO definido en la variables de entorno y si no coge el 3000
const PORT = process.env.PORT || 3000;

//URL conexion con mongodb

const MONGO_URI = process.env.MONGO_URI;

// Ruta de la API para obtener provincias y municipios
app.get("/api/municipios", (req, res) => {
  
  // Leemos el fichero JSON
  const datos = fs.readFileSync("./backend/data/municipios.json", "utf8");

  // Convertimos el texto JSON en un objeto JavaScript
  const datosJson = JSON.parse(datos);

  // Enviamos los datos como respuesta al cliente
  res.json(datosJson);
});

// Ruta de la API para obtener especialidades
app.get("/api/especialidades", (req, res) => {
  
  // Leemos el fichero JSON
  const datos = fs.readFileSync("./backend/data/especialidades.json", "utf8");

  // Convertimos el texto JSON en un objeto JavaScript
  const datosJson = JSON.parse(datos);

  // Enviamos los datos como respuesta al cliente web
  res.json(datosJson);
});

//
async function creaAdmin() {
  const existeAdmin = await Usuario.findOne({ rol: "admin" });
  if (!existeAdmin) {
    const passHash = await bcrypt.hash("admin123", 10); // o desde process.env.ADMIN_PASS
    await Usuario.create({
      dniusu: "99999999R",
      mailusu: "admin@sanidadteis.com",
      passusu: passHash,
      rol: "admin",
    });
    console.log("Usuario admin creado por defecto");
  } else {
    console.log("Usuario admin ya existe");
  }
}

// Ponemos el servidor a escuchar en el puerto 3000

async function iniciaServer(){
    try{
      //conectamos con mongodb
      await mongoose.connect(MONGO_URI);
      console.log("Conectado a MongoDB");
      await creaAdmin();
      app.listen(PORT, () => {
      console.log(`Servidor funcionando en http://localhost:${PORT}`);
        });
    } catch(error){
      console.error("error de conexion", error)
    }
  }

iniciaServer();
