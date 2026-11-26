import { register } from "../services/authService.js";
import { registerSchema } from "../validations/authSchemas.js";

export async function registerController(req, res, next) {
    const data = req.body;
    const validationResult = registerSchema.safeParse(data);

    if(!validationResult.success) {
        const errors = validationResult.error.issues;

        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }

    try {
        const user = await register(validationResult.data);

        return res.status(201).json(user);
    } catch (error) {
        next(error);
    }
}