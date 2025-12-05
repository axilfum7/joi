import Image from '../schemas/image-of-product.schema.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/sucess-response.js';
import { errorRes } from '../utils/error-response.js';

class ImageController {
    async create(req, res) {
        try {
            const { image } = req.body;
            const existsImage = await Image.findOne({ image });
            if (existsImage) {
                throw new ApiError('Image name already exists', 409);
            }
            const newImage = await Image.create(req.body);
            return successRes(res, newImage, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async findAll(_req, res) {
        try {
            const images = await Image.find().populate('products');
            return successRes(res, images);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async findOne(req, res) {
        try {
            const image = await Image.findById(req.params?.id).populate('products');
            if (!image) {
                throw new ApiError('Image not found', 404);
            }
            return successRes(res, image);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async update(req, res) {
        try {
            const image = await Image.findById(req.params?.id);
            if (!image) {
                throw new ApiError('Image not found', 404);
            }
            const updatedImage = await Image.findByIdAndUpdate(req.params.id, req.body, { new: true });
            return successRes(res, updatedImage);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    async remove(req, res) {
        try {
            const image = await Image.findById(req.params?.id);
            if (!image) {
                throw new ApiError('Image not found', 404);
            }
            await Image.findByIdAndDelete(req.params.id);
            return successRes(res, {});
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new ImageController();