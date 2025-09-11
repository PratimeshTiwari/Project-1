import {getProduct,getProductById,addProduct,deleteProduct} from '../data/products.js';
import {v4} from 'uuid';

//separte methods for getall and getbyid
// export const getAllProducts = (req,res)=>{
//     return res.status(200).json({
//         success : true,
//         message : "Products fetched",
//         data : getProduct()
//     });
// }

// export const getSingleProduct = (req,res) => {
//     const result = getProductById(req.params.id);
//     if(!result.success){
//         return res.status(404).json(result);
//     }
//     return res.status(200).json(result);
// }


//combined method for getall and getone apis
export const getProducts = (req,res) =>{
    const {id} = req.params;
    if(id){
        const result = getProductById(id);
        if(!result.success){
            return res.status(404).json(result);
        }
        return res.status(200).json(result);
    }
    const result = getProduct();
    return res.status(200).json(result);
}



export const createProduct = (req,res) => {
    const newProduct = {id : v4() , ...req.body};
    const result = addProduct(newProduct);
    res.status(200).json(result);
}

export const deleteProductById = (req,res) => {
    const result = deleteProduct(req.params.id);
    if(!result.success){
        return res.status(404).json(result);
    }
    return res.status(200).json(result);
}

export const updateProductById = (req,res) => {
    const found = getProductById(req.params.id);
    if(!found.success){
        return res.status(404).json(found);
    }

    let product = found.data;
    if(req.body.name !== undefined){
        product.name = req.body.name;
    }
    if(req.body.price !== undefined){
        product.price = req.body.price;
    }
    if(req.body.category !== undefined){
        product.category = req.body.category;
    }

    return res.status(200).json({
        success : true,
        message : "Product updated",
        data : product
    });
}