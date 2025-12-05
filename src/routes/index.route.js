import { Router } from "express";

import categoryRouter from './category.route.js';
import productRouter from './product.routes.js';
import imageProductRouter from './image-of-product.route.js'

const router = Router();

router
    .use('/category', categoryRouter)
    .use('/product', productRouter)
    .use('/image_product',imageProductRouter)

export default router;
