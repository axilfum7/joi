import Joi from "joi";

class ImageValidator {
    create(data) {
        const image = Joi.object({
            image: Joi.string().optional(),
            product: Joi.string().hex().length(24).optional()
            
        });
        return image.validate(data);
    }

    update(data) {
        const image = Joi.object({
            image: Joi.string().optional(),
            product: Joi.string().hex().length(24).optional()
            
        });
        return image.validate(data);
    }
}

export default new ImageValidator();
