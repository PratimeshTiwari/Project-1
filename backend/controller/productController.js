import { 
    getProductDBController, 
    getProductByIdDBController, 
    addOrUpdateProductDBController, 
    deleteProductDBController 
} from '../data/products.js';
import { v4 } from 'uuid';

// Combined Get All or Get Single Product API
export const getProducts = async (req, res) => {
    const { id } = req.query;

    if(id){
        const result = await getProductByIdDBController(id);
        if (!result.success) return res.status(404).json(result);
        return res.status(200).json(result);
    }

    const result = await getProductDBController();
    return res.status(200).json(result);
};

// Combined Add or Update Product API
export const addOrUpdateProduct = async (req, res) => {
    let productData;

    if(req.body.id){
        const found = await getProductByIdDBController(req.body.id);
        if (!found.success) {
            return res.status(404).json(found);
        }

        const updatedProduct = {
            id: req.body.id,
            name: req.body.name ?? found.data.name,
            price: req.body.price ?? found.data.price,
            category: req.body.category ?? found.data.category
        };

        const result = await addOrUpdateProductDBController(updatedProduct);
        return res.status(200).json(result);
    }

    const newProduct = { id: v4(), ...req.body };
    const result = await addOrUpdateProductDBController(newProduct);
    return res.status(200).json(result);
};

// Delete Product API
export const deleteProductById = async (req, res) => {
    const result = await deleteProductDBController(req.params.id);
    if (!result.success) {
        return res.status(404).json(result);
    }
    return res.status(200).json(result);
};
