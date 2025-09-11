let products = []

export const getProductDBController = () => {
    return {
        success : true,
        message : "All products fetched",
        data : products
    };
};


export const getProductByIdDBController = (id) => {
    for(let i = 0 ; i < products.length ; i++){
        if(products[i].id === id){
            return {
                success : true,
                message : "Product Found",
                data : products[i]
            };
        }
    }
    return {
        success : false,
        message : "Product not found"
    };
}

export const addOrUpdateProductDBController = (product) => {
    let found = false;
    for(let i = 0 ; i < products.length ; i++){
        if(products[i].id === product.id){
            if(product.name !== undefined){
                products[i].name = product.name;
            }
            if(product.price !== undefined){
                products[i].price = product.price;
            }
            if(product.category !== undefined){
                products[i].category = product.category;
            }
            found = true;
            return {
                success : true,
                message : "Product updated",
                data : products[i]
            };
        }
    }

    
    products.push(product);
    return {
        success : true,
        message : "Product added",
        data : product
    };
}

export const deleteProductDBController = (id) => {
    const initialLength = products.length;
    products = products.filter((p)=>p.id !== id);

    if(products.length < initialLength){
        return {
            success : true,
            message : "Product Deleted"
        }
    }

    return {
        success : false,
        message : "Product Not found"
    };
}