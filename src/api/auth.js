
import axios from "axios";

// URL base de la API del servidor, donde se encuentran las rutas de autenticación.


// Función para registrar un nuevo usuario.
export async function registroUsuario({ dni, email, password }) {
  try {
    // Enviamos una petición POST al servidor con los datos del usuario.
    // Adaptamos los nombres de los campos al formato que espera el backend.
    const response = await axios.post(`${API_URL}registro`, {
      dniusu: dni,
      mailusu: email,
      passusu: password,
    });

    // Devolvemos los datos de la respuesta del servidor.
    return response.data;

  } catch (error) {
    // Mostramos el error en la consola si falla el registro.
    console.error("Error al registrar el usuario:", error);

    // Lanzamos el error para que pueda gestionarlo quien llame a la función.
    throw error;
  }
}
const API_URL = "http://localhost:3000/api/auth/";

// Función para iniciar sesión con el DNI o correo electrónico y la contraseña.
export async function loginUsuario({ usuario, password }) {
  try {
    // Enviamos una petición POST a la ruta de inicio de sesión.
    // Mandamos el identificador del usuario y su contraseña.
    const response = await axios.post(`${API_URL}login`, {
      usuario,
      password,
    });
    console.log("usuario logueado", response.data);
    // Devolvemos los datos recibidos, incluido el token JWT y el rol.
    return response.data;

  } catch (error) {
    // Mostramos el error en la consola si falla el inicio de sesión.
    console.error("Error al iniciar sesión:", error);

    // Lanzamos el error para que pueda gestionarlo el componente que utiliza la función.
    throw error;
  }
}
