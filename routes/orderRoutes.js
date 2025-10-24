import express from 'express';
import { addOrder, getMyOrders, getOrderById, updateOrderToPaid, getOrders } from '../controllers/orderController.js'; // ✅ add correct exports
import { protect, admin } from '../middleware/authMiddleware.js'; // ✅ note the .js

const orderRoutes = express.Router();

orderRoutes.post('/', protect, addOrder);
orderRoutes.get('/myorders', protect, getMyOrders);
orderRoutes.get('/:id', protect, getOrderById);
orderRoutes.put('/:id/pay', protect, updateOrderToPaid);
orderRoutes.get('/', protect, admin, getOrders);

export default orderRoutes;
