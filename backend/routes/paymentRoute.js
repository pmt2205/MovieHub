import express from 'express';
import { createMomoPayment, getPaymentById, momoIpn } from '../controllers/paymentController.js';

const router = express.Router();

router.get('/payment/:id', getPaymentById)
router.post('/momo', createMomoPayment)
router.post('/momo-ipn', momoIpn)



export default router;
