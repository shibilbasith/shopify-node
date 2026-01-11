const shopifyService = require('../services/shopify.service');
const crypto = require('crypto');

class ShopifyController {
  /**
   * Get access token
   */
  async getAccessToken(req, res) {
    try {
      const accessToken = await shopifyService.getAccessToken();
      res.json({
        success: true,
        message: 'Access token obtained successfully',
        data: {
          accessToken: accessToken.substring(0, 10) + '...', // Only show partial token for security
          expiresIn: '24 hours',
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Create a new customer
   */
  async createCustomer(req, res) {
    try {
      const { email, firstName, lastName, phone, tags, acceptsMarketing } = req.body;

      // Validate required fields
      if (!email || !firstName || !lastName) {
        return res.status(400).json({
          success: false,
          message: 'Email, firstName, and lastName are required fields',
        });
      }

      const customerData = {
        email,
        firstName,
        lastName,
        phone,
        // tags,
        // acceptsMarketing,
      };

      const customer = await shopifyService.createCustomer(customerData);

      res.status(201).json({
        success: true,
        message: 'Customer created successfully',
        data: customer,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Get list of customers
   */
  async getCustomers(req, res) {
    try {
      const first = parseInt(req.query.first) || 10;
      const customers = await shopifyService.getCustomers(first);

      res.json({
        success: true,
        message: 'Customers fetched successfully',
        data: customers,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Get customer by ID
   */
  async getCustomerById(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Customer ID is required',
        });
      }

      const customer = await shopifyService.getCustomerById('gid://shopify/Customer/' + id);

      if (!customer) {
        return res.status(404).json({
          success: false,
          message: 'Customer not found',
        });
      }

      res.json({
        success: true,
        message: 'Customer fetched successfully',
        data: customer,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Update customer
   */
  async updateCustomer(req, res) {
    try {
      const { id } = req.params;
      const customerData = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Customer ID is required',
        });
      }

      const customer = await shopifyService.updateCustomer(id, customerData);

      res.json({
        success: true,
        message: 'Customer updated successfully',
        data: customer,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Get shop information
   */
  async getShopInfo(req, res) {
    try {
      const shopInfo = await shopifyService.getShopInfo();

      res.json({
        success: true,
        message: 'Shop information fetched successfully',
        data: shopInfo,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  /**
   * Test connection
   */
  async testConnection(req, res) {
    try {
      await shopifyService.getAccessToken();
      const shopInfo = await shopifyService.getShopInfo();

      res.json({
        success: true,
        message: 'Connection to Shopify API successful',
        data: {
          shop: shopInfo.name,
          domain: shopInfo.myshopifyDomain,
          plan: shopInfo.plan.displayName,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to connect to Shopify API',
        error: error.message,
      });
    }
  }
  async webhookCustomerCreate(req, res) {
    try {
      // HMAC validation is already done by middleware
      const customerData = req.body;
      console.log('✅ Webhook received for customer creation:', customerData);

      // Process your webhook data here
      // e.g., save to database, trigger other actions, etc.

      res.status(200).json({
        success: true,
        message: 'Webhook received successfully',
        data: customerData,
      });
    } catch (error) {
      console.error('Error processing customer create webhook:', error);
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  async webhookCustomerOrder(req, res) {
    try {
      const data = req.body; // Now safe to parse
      console.log('Verified order webhook:', data);

      res.status(200).json({
        success: true,
        message: 'Webhook received successfully',
        data,
      });
    } catch (error) {
      console.error('Error processing customer order webhook:', error);
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }

  async webhookProductCreate(req, res) {
    try {
      // HMAC validation is already done by middleware
      const productData = req.body;
      console.log('✅ Webhook received for product creation:', productData);

      // Process your webhook data here
      // e.g., save to database, update inventory, etc.

      res.status(200).json({
        success: true,
        message: 'Webhook received successfully',
        data: productData,
      });
    } catch (error) {
      console.error('Error processing product create webhook:', error);
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.response?.data || error.message,
      });
    }
  }
}

module.exports = new ShopifyController();
