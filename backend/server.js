import express from 'express';
import dotenv from 'dotenv';
import productRoutes from './router/productRoutes.js';

dotenv.config();
const app = express();

const PORT = process.env.PORT ?? 3355;

app.use(express.json());
app.use('/api/products',productRoutes);

app.listen(PORT,()=>{
    console.log(`Server started on ${PORT}`);
})