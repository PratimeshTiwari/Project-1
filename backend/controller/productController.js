import {getProductDBController,getProductByIdDBController,addOrUpdateProductDBController,deleteProductDBController} from '../data/products.js';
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
//     const result = getProductByIdDBController(req.params.id);
//     if(!result.success){
//         return res.status(404).json(result);
//     }
//     return res.status(200).json(result);
// }


//combined method for getall and getone apis
export const getProducts = (req,res) =>{
    const {id} = req.query;
    if(id){
        const result = getProductByIdDBController(id);
        if(!result.success){
            return res.status(404).json(result);
        }
        return res.status(200).json(result);
    }
    const result = getProductDBController();
    return res.status(200).json(result);
}



//separate create and update functions 
// export const createProduct = (req,res) => {
//     const newProduct = {id : v4() , ...req.body};
//     const result = addProduct(newProduct);
//     res.status(200).json(result);
// }
// export const updateProductById = (req,res) => {
//     const found = getProductByIdDBController(req.params.id);
//     if(!found.success){
//         return res.status(404).json(found);
//     }

//     let product = found.data;
//     if(req.body.name !== undefined){
//         product.name = req.body.name;
//     }
//     if(req.body.price !== undefined){
//         product.price = req.body.price;
//     }
//     if(req.body.category !== undefined){
//         product.category = req.body.category;
//     }

//     return res.status(200).json({
//         success : true,
//         message : "Product updated",
//         data : product
//     });
// }

//combined function for add and update 
export const addOrUpdateProduct = (req,res) => {
    let productData;
    if(req.body.id){
        const found = getProductByIdDBController(req.body.id);
        if(!found.success){
            return res.status(404).json(found);
        }

        const updatedProduct = {
            id : req.body.id,
            name : req.body.name ?? found.data.name,
            price : req.body.price ?? found.data.price,
            category : req.body.category ?? found.data.category 
        };

        const result = addOrUpdateProductDBController(updatedProduct);
        return res.status(200).json(result);
    }

    const newProduct = {id: v4(),...req.body};
    const result = addOrUpdateProductDBController(newProduct);
    return res.status(200).json(result);
}


export const deleteProductById = (req,res) => {
    const result = deleteProductDBController(req.params.id);
    if(!result.success){
        return res.status(404).json(result);
    }
    return res.status(200).json(result);
}

