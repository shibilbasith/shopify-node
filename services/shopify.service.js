const axios = require('axios');
require('dotenv').config();

class ShopifyService {
  constructor() {
    this.shopName = process.env.SHOPIFY_SHOP_NAME;
    this.clientId = process.env.SHOPIFY_CLIENT_ID;
    this.clientSecret = process.env.SHOPIFY_CLIENT_SECRET;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get access token using client credentials grant
   * Automatically refreshes if token is expired
   */
  async getAccessToken() {
    // Check if we have a valid token
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      const tokenUrl = `https://${this.shopName}/admin/oauth/access_token`;

      const response = await axios.post(
        tokenUrl,
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: this.clientId,
          client_secret: this.clientSecret,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      this.accessToken = response.data.access_token;
      // Set expiry to 23 hours (token valid for 24 hours, refresh 1 hour early)
      this.tokenExpiry = Date.now() + (response.data.expires_in - 3600) * 1000;

      console.log('Access token obtained successfully');
      console.log('Scopes:', response.data.scope);
      console.log('Expires in:', response.data.expires_in, 'seconds');

      return this.accessToken;
    } catch (error) {
      console.error('Error getting access token:', error.response?.data || error.message);
      throw new Error('Failed to obtain access token');
    }
  }

  /**
   * Make a GraphQL query to Shopify Admin API
   */
  async graphqlQuery(query, variables = {}) {
    try {
      const accessToken = await this.getAccessToken();
      const graphqlUrl = `https://${this.shopName}/admin/api/2026-01/graphql.json`;

      const response = await axios.post(
        graphqlUrl,
        {
          query,
          variables,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': accessToken,
          },
        }
      );

      if (response.data.errors) {
        console.error('GraphQL Errors:', JSON.stringify(response.data.errors, null, 2));
        throw new Error('GraphQL query returned errors');
      }

      return response.data;
    } catch (error) {
      console.error('Error executing GraphQL query:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Create a customer using GraphQL Admin API
   */
  async createCustomer(customerData) {
    const mutation = `
      mutation customerCreate($input: CustomerInput!) {
        customerCreate(input: $input) {
          customer {
            id
            email
            firstName
            lastName
            phone
            tags
            state
            createdAt
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const variables = {
      input: {
        email: customerData.email,
        firstName: customerData.firstName,
        lastName: customerData.lastName,
        phone: customerData.phone || null,
        // tags: customerData.tags || [],
        // acceptsMarketing: customerData.acceptsMarketing || false,
      },
    };

    try {
      const response = await this.graphqlQuery(mutation, variables);

      if (response.data.customerCreate.userErrors.length > 0) {
        console.error('User Errors:', response.data.customerCreate.userErrors);
        throw new Error(response.data.customerCreate.userErrors.map(err => `${err.field}: ${err.message}`).join(', '));
      }

      return response.data.customerCreate.customer;
    } catch (error) {
      console.error('Error creating customer:', error.message);
      throw error;
    }
  }

  /**
   * Get customers with pagination
   */
  async getCustomers(first = 10) {
    const query = `
      query getCustomers($first: Int!) {
        customers(first: $first) {
          edges {
            node {
              id
              email
              firstName
              lastName
              phone
              createdAt
              state
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
      }
    `;

    const variables = { first };

    try {
      const response = await this.graphqlQuery(query, variables);
      return response.data.customers;
    } catch (error) {
      console.error('Error fetching customers:', error.message);
      throw error;
    }
  }

  /**
   * Get customer by ID
   */
  async getCustomerById(customerId) {
    const query = `
      query getCustomer($id: ID!) {
        customer(id: $id) {
          id
          email
          firstName
          lastName
          phone
          tags
          state
          createdAt
          addresses {
            address1
            address2
            city
            province
            country
            zip
          }
        }
      }
    `;

    const variables = { id: customerId };

    try {
      const response = await this.graphqlQuery(query, variables);
      return response.data.customer;
    } catch (error) {
      console.error('Error fetching customer:', error.message);
      throw error;
    }
  }

  /**
   * Update customer
   */
  async updateCustomer(customerId, customerData) {
    const mutation = `
      mutation customerUpdate($input: CustomerInput!) {
        customerUpdate(input: $input) {
          customer {
            id
            email
            firstName
            lastName
            phone
            tags
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const variables = {
      input: {
        id: customerId,
        ...customerData,
      },
    };

    try {
      const response = await this.graphqlQuery(mutation, variables);

      if (response.data.customerUpdate.userErrors.length > 0) {
        throw new Error(response.data.customerUpdate.userErrors.map(err => `${err.field}: ${err.message}`).join(', '));
      }

      return response.data.customerUpdate.customer;
    } catch (error) {
      console.error('Error updating customer:', error.message);
      throw error;
    }
  }

  /**
   * Get shop information
   */
  async getShopInfo() {
    const query = `
      query {
        shop {
          id
          name
          email
          myshopifyDomain
          plan {
            displayName
          }
        }
      }
    `;

    try {
      const response = await this.graphqlQuery(query);
      return response.data.shop;
    } catch (error) {
      console.error('Error fetching shop info:', error.message);
      throw error;
    }
  }
}

module.exports = new ShopifyService();
