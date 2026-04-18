import joi from "joi";

const skillSchema = joi.object({
    title: joi.string().trim().min(3).max(150)
        .pattern(/^[A-Za-záéíóúÁÉÍÓÚñÑ0-9\s.,\-]+$/)
        .required()
        .messages({
            "string.empty": "El título es requerido",
            "string.min": "El título debe tener al menos 3 caracteres",
            "string.pattern.base": "El título contiene caracteres no permitidos",
        }),
    description: joi.string().trim().min(10).max(500).required().messages({
        "string.empty": "La descripción es requerida",
        "string.min": "La descripción debe tener al menos 10 caracteres",
    }),
    categoryId: joi.number().integer().positive().required().messages({
        "number.base": "La categoría es requerida",
    }),
    availability: joi.boolean().default(true),
    status: joi.number().valid(0, 1).default(1),
}).required();

const updateSkillSchema = joi.object({
    title: joi.string().trim().min(3).max(150).pattern(/^[A-Za-záéíóúÁÉÍÓÚñÑ0-9\s.,\-]+$/),
    description: joi.string().trim().min(10).max(500),
    categoryId: joi.number().integer().positive(),
    availability: joi.boolean(),
    status: joi.number().valid(0, 1),
}).min(1).required();

export function loadSkillData(data: any) {
    const { error, value } = skillSchema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}

export function loadUpdateSkillData(data: any) {
    const { error, value } = updateSkillSchema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}
