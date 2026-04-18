import joi from 'joi';

export type ReturnUserData = {
    name: string;
    email: string;
    password: string;
    status: number;
}

type ValidationUserData = {
    error: joi.ValidationError | undefined;
    value: ReturnUserData;
}

function validateUserData(data: any): ValidationUserData {
    const userSchema = joi.object({
        name: joi
            .string()
            .trim()
            .min(3)
            .pattern(/^[A-Za-záéíóúÁÉÍÓÚàèìòùÑñ]+(?:\s[A-Za-záéíóúÁÉÍÓÚàèìòùÑñ]+)?$/)
            .required()
            .messages({
                'string.base': 'El nombre debe ser un texto',
                'string.empty': 'El nombre es requerido',
                'string.min': 'El nombre debe tener al menos 3 caracteres',
                'string.pattern.base': 'El nombre solo puede contener letras y un espacio',
            }),
        email: joi
            .string()
            .email({ tlds: { allow: false } })
            .required()
            .messages({
                'string.email': 'Correo electrónico no válido',
                'string.empty': 'El correo es requerido',
            }),
        password: joi
            .string()
            .min(6)
            .required()
            .messages({
                'string.base': 'La contraseña debe ser un texto',
                'string.empty': 'La contraseña es requerida',
                'string.min': 'La contraseña debe tener al menos 6 caracteres',
            }),
        status: joi
            .number()
            .valid(0, 1)
            .required()
            .messages({
                'number.base': 'El estado debe ser numérico',
                'any.only': 'El estado debe ser 0 o 1',
                'any.required': 'El estado es obligatorio',
            }),

    }).required().unknown(false);

    const { error, value } = userSchema.validate(data, { abortEarly: false });
    return { error, value };
}

export const loadUserData = (data: any): ReturnUserData => {
    const result = validateUserData(data);
    if (result.error) {
        // Une todos los mensajes en una sola cadena (o podrías retornar un array)
        const message = result.error.details.map(d => d.message).join(', ');
        throw new Error(message);
    }
    return result.value;
}
