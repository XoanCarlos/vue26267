// modelo doctor

import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
    {
    //iddoc: { type: String, unique: true}, //uso el id de mongodb como iddoc
    nomedoc: { type: String, required: true},
    apeldoc: { type: String, required: true},
    coledoc: { type: Boolean, required: true},
    movildoc: { type: String, required: true},
    maildoc: { type: String, required: true, unique: true},
    espedoc: { type: String, required: true},
    rol: { type: String, default: "doctor" }, // rol por defecto es doctor
    },

    {
    collection: "doctores"
    }
);

export default mongoose.model("Doctor", DoctorSchema);