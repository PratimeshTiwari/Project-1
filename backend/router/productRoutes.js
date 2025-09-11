import express from 'express';
import { getAllProducts,getSingleProduct,createProduct,deleteProductById,updateProductById } from '../controller/productController.js';
const router = express.Router();



router.get('/',getAllProducts);
router.get('/:id',getSingleProduct);
router.post('/',createProduct);
router.delete('/:id',deleteProductById);
router.patch('/:id',updateProductById);

export default router;