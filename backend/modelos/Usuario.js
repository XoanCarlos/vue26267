import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema(
    {
    dniusu: { type: String, default: ""},
    mailusu: { type: String, default: ""},
    passusu: { type: String, required: true, default: ""},
    rol: {
        type: String,
        enum: ["admin", "doctor", "paciente"],
        required: true,
        default: "paciente"
    }
    },
    {
        collection: "usuarios"
    }
);

export default mongoose.model("Usuario", UsuarioSchema);