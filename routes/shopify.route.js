const express = require('express');
const router = express.Router();
const shopifyController = require('../controllers/shopify.controller');
const { validateWebhookHmac, verifyHmac, verifyWebhook } = require('../middleware/webhook.middleware');

router.get('/test', shopifyController.testConnection);
router.get('/token', shopifyController.getAccessToken);
router.get('/shop', shopifyController.getShopInfo);

router.post('/customers', shopifyController.createCustomer);
router.get('/customers', shopifyController.getCustomers);
router.get('/customers/:id', shopifyController.getCustomerById);
router.put('/customers/:id', shopifyController.updateCustomer);

// router.get('/products', shopifyController.getProducts);
// router.get('/products/:id', shopifyController.getProductById);
// router.put('/products/:id', shopifyController.updateProduct);

// router.get('/orders', shopifyController.getOrders);
// router.get('/orders/:id', shopifyController.getOrderById);
// router.post('/orders', shopifyController.createOrder);

// Webhook routes - express.raw() is applied to these in index.js
router.post('/webhooks/customer/create', verifyWebhook, shopifyController.webhookCustomerCreate);
router.post('/webhooks/customer/order', verifyWebhook, shopifyController.webhookCustomerOrder);
router.post('/webhooks/product/create', shopifyController.webhookProductCreate);

module.exports = router;
