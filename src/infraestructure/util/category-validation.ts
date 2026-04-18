import joi from "joi";

const categorySchema = joi.object({
    name: joi.string().trim().min(2).max(100)
        .pattern(/^[A-Za-záéíóúÁÉÍÓÚñÑ0-9\s]+$/)
        .required()
        .messages({
            "string.empty": "El nombre es requerido",
            "string.min": "El nombre debe tener al menos 2 caracteres",
            "string.pattern.base": "El nombre solo puede contener letras, números y espacios",
        }),
    description: joi.string().trim().min(5).max(255).required().messages({
        "string.empty": "La descripción es requerida",
        "string.min": "La descripción debe tener al menos 5 caracteres",
    }),
    status: joi.number().valid(0, 1).default(1),
}).required();

const updateCategorySchema = joi.object({
    name: joi.string().trim().min(2).max(100).pattern(/^[A-Za-záéíóúÁÉÍÓÚñÑ0-9\s]+$/),
    description: joi.string().trim().min(5).max(255),
    status: joi.number().valid(0, 1),
}).min(1).required();

export function loadCategoryData(data: any) {
    const { error, value } = categorySchema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}

export function loadUpdateCategoryData(data: any) {
    const { error, value } = updateCategorySchema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}
