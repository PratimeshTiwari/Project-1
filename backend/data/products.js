import {pool} from './db.js';
export const getProductDBController = async () =>{
    const [rows] = await pool.query('SELECT * FROM products');
    return{
        success: true,
        message: "All products fetched",
        data: rows
    };
};

export const getProductByIdDBController = async (id) =>{
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?',[id]);
    if(rows.length === 0){
        return {
            success:false,
            message:"Product not found"
        };
    }
    return {
        success: true,
        message: "Product Found",
        data: rows[0]
    };
};

export const addOrUpdateProductDBController = async (product) => {
    const [existingRows] = await pool.query('SELECT * FROM products WHERE id = ?', [product.id]);
    if(existingRows.length > 0){
        await pool.query(
            'UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?',
            [product.name, product.price, product.category, product.id]
        );
        const [updatedRows] = await pool.query('SELECT * FROM products WHERE id = ?', [product.id]);
        return {
            success: true,
            message: "Product updated",
            data: updatedRows[0]
        };
    }

    await pool.query(
        'INSERT INTO products (id, name, price, category) VALUES (?, ?, ?, ?)',
        [product.id, product.name, product.price, product.category]
    );
    return {
        success: true,
        message: "Product added",
        data: product
    };
};

export const deleteProductDBController = async (id) => {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
        return {
            success: false,
            message: "Product Not found"
        };
    }

    return {
        success: true,
         message: "Product Deleted"
        };
};
