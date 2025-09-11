import express from 'express';
import { getProducts,addOrUpdateProduct,deleteProductById} from '../controller/productController.js';
const router = express.Router();



router.get('/',getProducts); //get all or get one route
router.post('/',addOrUpdateProduct); //create and update route
router.delete('/:id',deleteProductById); //delete single product 


export default router;