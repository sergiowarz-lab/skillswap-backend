import joi from "joi";

export type ReturnLoginData = { email: string; password: string };

function validateLogin(data: any) {
    const schema = joi.object({
        email: joi.string().email({ tlds: { allow: false } }).required().messages({
            "string.email": "Correo electrónico no válido",
            "string.empty": "El correo es requerido",
        }),
        password: joi.string().min(6).required().messages({
            "string.empty": "La contraseña es requerida",
            "string.min": "La contraseña debe tener al menos 6 caracteres",
        }),
    }).required();

    return schema.validate(data, { abortEarly: false });
}

export function loadLoginData(data: any): ReturnLoginData {
    const { error, value } = validateLogin(data);
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}
