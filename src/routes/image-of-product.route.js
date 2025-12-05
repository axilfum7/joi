import { Router } from "express";
import controller from '../controllers/image-of-product.controller.js';
import { validator } from '../middlewares/validation-handle.js';
import imageValid from '../validation/image-of-product.js'

const router = Router();

router
    .post('/', validator(imageValid.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .patch('/:id', validator(imageValid.update), controller.update)
    .delete('/:id', controller.remove)

export default router;
