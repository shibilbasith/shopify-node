# Shopify Node.js API

A Node.js application that implements Shopify authentication using client credentials grant and provides GraphQL Admin API integration for customer management.

## Features

- ✅ OAuth 2.0 Client Credentials Grant authentication
- ✅ Automatic access token refresh (24-hour validity)
- ✅ GraphQL Admin API integration
- ✅ Customer management (Create, Read, Update)
- ✅ Shop information retrieval
- ✅ MVC architecture (Routes, Controllers, Services)

## Prerequisites

- Node.js (v14 or higher)
- A Shopify store
- Shopify app with Client ID and Client Secret
- Required access scopes: `write_customers`, `read_customers`

## Installation

1. Clone the repository:

```bash
cd shopify-node
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

```bash
cp .env.example .env
```

4. Update `.env` with your Shopify credentials:

```env
SHOPIFY_SHOP_NAME=your-shop-name.myshopify.com
SHOPIFY_CLIENT_ID=your_client_id_here
SHOPIFY_CLIENT_SECRET=your_client_secret_here
PORT=3000
```

## Getting Shopify Credentials

1. Go to [Shopify Partners Dashboard](https://partners.shopify.com/)
2. Create a new app or select an existing one
3. Navigate to **Settings** page
4. Copy your **Client ID** and **Client Secret**
5. Configure access scopes: `write_customers`, `read_customers`
6. Install the app in your test store

## Usage

### Start the server:

```bash
# Production mode
npm start

# Development mode (with nodemon)
npm run dev
```

The server will start at `http://localhost:3000`

## API Endpoints

### Test Connection

```http
GET /api/shopify/test
```

Tests the connection to Shopify API and retrieves shop information.

### Get Access Token

```http
GET /api/shopify/token
```

Retrieves and displays partial access token (for testing).

### Get Shop Information

```http
GET /api/shopify/shop
```

Retrieves information about your Shopify store.

### Create Customer

```http
POST /api/shopify/customers
Content-Type: application/json

{
  "email": "customer@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "tags": ["VIP", "Newsletter"],
  "acceptsMarketing": true
}
```

### Get Customers

```http
GET /api/shopify/customers?first=10
```

Retrieves a list of customers. Query parameter `first` controls the number of results (default: 10).

### Get Customer by ID

```http
GET /api/shopify/customers/:id
```

Retrieves a specific customer by their Shopify ID.

Example:

```http
GET /api/shopify/customers/gid://shopify/Customer/123456789
```

### Update Customer

```http
PUT /api/shopify/customers/:id
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "phone": "+9876543210",
  "tags": ["Premium"]
}
```

## Project Structure

```
shopify-node/
├── controllers/
│   └── shopify.controller.js    # Request handlers
├── routes/
│   └── shopify.route.js          # API routes
├── services/
│   └── shopify.service.js        # Business logic & Shopify API integration
├── .env                          # Environment variables (not in git)
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore file
├── index.js                      # Application entry point
├── package.json                  # Dependencies and scripts
└── README.md                     # Documentation
```

## Example Requests

### Testing with cURL

**Test Connection:**

```bash
curl http://localhost:3000/api/shopify/test
```

**Create a Customer:**

```bash
curl -X POST http://localhost:3000/api/shopify/customers \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "tags": ["New Customer"],
    "acceptsMarketing": true
  }'
```

**Get Customers:**

```bash
curl http://localhost:3000/api/shopify/customers?first=5
```

### Testing with Postman

1. Import the collection or create requests manually
2. Set the base URL to `http://localhost:3000`
3. Use the endpoints listed above

## Authentication Flow

This application uses the **Client Credentials Grant** OAuth 2.0 flow:

1. App exchanges Client ID and Client Secret with Shopify
2. Receives an access token valid for 24 hours
3. Token is automatically refreshed when expired
4. All GraphQL requests include the access token in headers

## GraphQL API

The service layer uses GraphQL for all Shopify API interactions:

- **Mutations:** Create and update operations
- **Queries:** Read operations
- **Error Handling:** Captures and processes GraphQL errors and user errors

## Error Handling

The application includes comprehensive error handling:

- GraphQL errors are logged and returned to the client
- HTTP errors include appropriate status codes
- User-friendly error messages
- Validation for required fields

## Security Best Practices

⚠️ **Important Security Notes:**

- Never commit `.env` file to version control
- Keep your Client Secret secure
- Rotate credentials if compromised
- Use environment variables for all sensitive data
- Implement rate limiting in production
- Add authentication/authorization for public APIs

## Rate Limits

Shopify GraphQL Admin API has rate limits based on query cost:

- Maximum: 1000 points
- Restore rate: 50 points/second
- Monitor `extensions.cost` in responses

## Troubleshooting

### Access Token Errors

- Verify your Client ID and Client Secret
- Ensure the app is installed in the store
- Check that required scopes are granted

### GraphQL Errors

- Review error messages in the response
- Check `userErrors` field in mutation responses
- Verify data format matches Shopify requirements

### Connection Issues

- Confirm shop name format: `your-shop.myshopify.com`
- Check network connectivity
- Verify API endpoint URLs

## Resources

- [Shopify Admin API Documentation](https://shopify.dev/docs/api/admin-graphql)
- [Client Credentials Grant Guide](https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/client-credentials-grant)
- [GraphQL Admin API Reference](https://shopify.dev/docs/api/admin-graphql/latest)
- [@shopify/shopify-api Package](https://www.npmjs.com/package/@shopify/shopify-api)

## License

ISC

## Support

For issues and questions:

- Review Shopify API documentation
- Check error messages and logs
- Verify credentials and permissions
