"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const paymentController_1 = require("../controllers/paymentController");
const router = (0, express_1.Router)();
// Webhook endpoint (no authentication needed)
router.post('/webhook', paymentController_1.PaymentController.handleWebhook);
// Get payment status (public for checking payment status)
router.get('/:orderId/status', paymentController_1.PaymentController.checkPaymentStatus);
exports.default = router;
