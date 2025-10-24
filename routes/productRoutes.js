import express from 'express';
import { getProduct, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const productRoutes = express.Router();

productRoutes.get('/', getProduct);
productRoutes.get('/:id', getProductById);
productRoutes.post('/', protect, admin, createProduct);
productRoutes.put('/:id', protect, admin, updateProduct);
productRoutes.delete('/:id', protect, admin, deleteProduct);

export default productRoutes;
