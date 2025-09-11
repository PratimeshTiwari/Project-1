import express from 'express';
import dotenv from 'dotenv';
import path from 'path';

import productRoutes from './router/productRoutes.js';

dotenv.config({ path: path.resolve(process.cwd(), './.env') });


const app = express();

const PORT = process.env.PORT ?? 3355;

app.use(express.json());
app.use('/api/products',productRoutes);

app.listen(PORT,()=>{
    console.log(`Server started on ${PORT}`);
})