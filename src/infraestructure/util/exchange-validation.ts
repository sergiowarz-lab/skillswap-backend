import joi from "joi";

export function loadRequestData(data: any) {
    const schema = joi.object({
        receiverId: joi.number().integer().positive().required().messages({
            "number.base": "El receptor es requerido",
        }),
        skillId: joi.number().integer().positive().required().messages({
            "number.base": "La habilidad es requerida",
        }),
    }).required();

    const { error, value } = schema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}

export function loadStatusData(data: any) {
    const schema = joi.object({
        status: joi.string().valid("accepted", "rejected").required().messages({
            "any.only": "El estado debe ser 'accepted' o 'rejected'",
            "string.empty": "El estado es requerido",
        }),
    }).required();

    const { error, value } = schema.validate(data, { abortEarly: false });
    if (error) throw new Error(error.details.map(d => d.message).join(", "));
    return value;
}
