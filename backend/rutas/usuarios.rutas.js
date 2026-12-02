
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";   //npm install jsonwebtoken
import Usuario from "../modelos/Usuario.js";
import Doctor from "../modelos/Doctor.js";

// Creamos un enrutador de Express para gestionar las rutas de autenticación.
const router = express.Router();

// Definimos la clave secreta que se utilizará para firmar los tokens JWT.
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET no está definida en el archivo .env");
}

// REGISTRO DE USUARIOS

// Definimos una ruta POST para registrar nuevos usuarios.
router.post("/registro", async (req, res) => {

// Obtenemos los datos enviados desde el formulario o el cliente. DNI a mayúsculas y se eliminan los espacios
  const dniusu = req.body.dniusu?.trim().toUpperCase();

// El correo electrónico se convierte a minúsculas para evitar duplicados

const mailusu = req.body.mailusu?.trim().toLowerCase();

// Obtenemos la contraseña introducida por el usuario.
const passusu = req.body.passusu;

// El usuario debe indicar DNI o correo electrónico, pero no ambos.
  if ((!dniusu && !mailusu) || (dniusu && mailusu) || !passusu) {
    return res.status(400).json({
      message: "Debe indicar solo DNI o solo correo electrónico y la contraseña"
    });
  }

  try {

    // Buscamos en la colección de usuarios si ya existe algún registro con el mismo DNI o con el mismo correo electrónico.
    const identificadores = [];
    if (dniusu) identificadores.push({ dniusu });
    if (mailusu) identificadores.push({ mailusu });
    const existeUser = await Usuario.findOne({ $or: identificadores });

    // Si encontramos un usuario con alguno de esos datos, impedimos que se registre de nuevo.código409
    if (existeUser) {
      return res.status(409).json({
        message: "Ya existe un usuario registrado con ese DNI o correo electrónico",
      });
    }

    // Comprobamos si los datos introducidos pertenecen a un doctor que ya está registrado en la colección de doctores.
    // Para ello, comparamos el DNI o el correo electrónico.
    const datosDoctor = [];
    if (dniusu) datosDoctor.push({ dnidoc: dniusu });
    if (mailusu) datosDoctor.push({ maildoc: mailusu });
    const esDoctor = await Doctor.findOne({ $or: datosDoctor });

    // Asignamos automáticamente el rol del usuario: Si existe como doctor, tendrá el rol "doctor".
    // En caso contrario, tendrá el rol "paciente".
    const rol = esDoctor ? "doctor" : "paciente";

    // Encriptamos (hasheamos) la contraseña utilizando bcrypt.El número 10 indica el coste del proceso de generación del hash.
    // Así evitamos guardar las contraseñas en texto plano en la base de datos.
    const haseadaPassword = await bcrypt.hash(passusu, 10);

    // Creamos un nuevo objeto Usuario con los datos recibidos, la contraseña protegida mediante hash y el rol asignado.
    const nuevoUsuario = new Usuario({
      dniusu,
      mailusu,
      passusu: haseadaPassword,
      rol,
    });

    // Guardamos el nuevo usuario en la base de datos MongoDB.
    await nuevoUsuario.save();

    // Si el registro se realiza correctamente, devolvemos 201 (recurso creado) y un mensaje de confirmación.
    // También devolvemos el rol que se ha asignado al usuario.
    return res.status(201).json({
      message: "Usuario registrado con éxito",
      rol,
    });

  } catch (error) {
    // mostramos el error en la consola del servidor.
    console.error("Error al registrar el usuario:", error);

    // Devolvemos un error 500, que indica un problema interno del servidor.
    return res.status(500).json({
      message: "Error al registrar el usuario"
    });
  }
});

// INICIO DE SESIÓN

// Definimos una ruta POST para permitir que los usuarios inicien sesión.
// Se puede acceder utilizando el DNI o el correo electrónico.
router.post("/login", async (req, res) => {

  // Obtenemos el identificador del usuario. Se aceptan dos posibles nombres de campo:
  // dniusu, mailusu  Si no se recibe ninguno, se utiliza una cadena vacía.
  const identificador = (
  req.body.usuario ||
  req.body.dniusu?.toUpperCase() ||
  req.body.mailusu ||
  ""
).trim();


  // Obtenemos la contraseña. // Se aceptan los campos passusu o password.
  const passusu = req.body.passusu || req.body.password || "";

  // Comprobamos que se hayan introducido tanto el identificador como la contraseña.
  if (!identificador || !passusu) {
    return res.status(400).json({
      message: "Debe indicar usuario (DNI o correo) y contraseña",
    });
  }

  try {

    // Buscamos al usuario en la base de datos. Comparamos el identificador con el DNI en mayúsculas
    // o con el correo electrónico en minúsculas El operador $or permite comprobar ambas posibilidades.
    const usuario = await Usuario.findOne({
      $or: [
        { dniusu: identificador.toUpperCase() },
        { mailusu: identificador.toLowerCase() },
      ],
    });

    // Si no encontramos ningún usuario con ese DNI o correo, error 401 (no autorizado).
    if (!usuario) {
      return res.status(401).json({
        message: "Credenciales incorrectas"
      });
    }

    // Comparamos la contraseña introducida con el hash  almacenado en la base de datos mediante bcrypt.
    // bcrypt.compare comprueba si ambas contraseñas coinciden sin necesidad de descifrar el hash.
    const passwordValida = await bcrypt.compare(
      passusu,
      usuario.passusu
    );

    // Si la contraseña no es correcta, rechazamos el acceso.
    if (!passwordValida) {
      return res.status(401).json({
        message: "Credenciales incorrectas"
      });
    }

    // Si las credenciales son correctas, generamos un token JWT.
    // Este token contiene información del usuario:
    // - id: identificador del usuario en MongoDB.
    // - dniusu: DNI del usuario.
    // - mailusu: correo electrónico.
    // - rol: tipo de usuario (doctor o paciente).
    //
    // El token se firma utilizando la clave secreta JWT_SECRET
    // y tendrá una duración de 8 horas.
    const token = jwt.sign(
      {
        id: usuario._id,
        dniusu: usuario.dniusu,
        mailusu: usuario.mailusu,
        rol: usuario.rol,
      },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    // Si el inicio de sesión es correcto, devolvemos:
    // - Un mensaje de confirmación.
    // - El token JWT generado.
    // - El DNI del usuario.
    // - El correo electrónico.
    // - El rol asignado.
    //
    // El cliente podrá utilizar el token para identificarse
    // en futuras peticiones a rutas protegidas.
    return res.json({
      message: "Inicio de sesión correcto",
      token,
      dniusu: usuario.dniusu,
      mailusu: usuario.mailusu,
      rol: usuario.rol,
    });

  } catch (error) {

    // Capturamos cualquier error producido durante el inicio de sesión
    // y lo mostramos en la consola del servidor.
    console.error("Error al iniciar sesión:", error);

    // Devolvemos un error 500 si se produce un fallo interno.
    return res.status(500).json({
      message: "Error al iniciar sesión"
    });
  }
});

// Exportamos el enrutador para poder utilizar estas rutas
// desde el archivo principal de la aplicación Express (por ejemplo, app.js).
export default router;
