import { shopifyApi } from '@shopify/shopify-api';
import '@shopify/shopify-api/adapters/node';
import 'dotenv/config';
// import appUninstallHandler from '../server/webhooks/app_uninstalled.js';

// Setup Shopify configuration
let shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_CLIENT_ID,
  apiSecretKey: process.env.SHOPIFY_CLIENT_SECRET,
  scopes: process.env.SHOPIFY_SCOPES,
  hostName: process.env.SHOPIFY_SHOP_NAME.replace(/https:\/\//, ''),
  hostScheme: 'https',
  apiVersion: '2026-01',
  isEmbeddedApp: true,
});

//Add custom user properties to base shopify obj
// shopify = {
//   ...shopify,
//   //   user: {
//   //     /**
//   //      * @type {Array<{
//   //      *   topics: import("../_developer/types/webhookTopics.js").WebhookTopics["topic"],
//   //      *   url: string,
//   //      *   callback: Function,
//   //      *   filter?: string,
//   //      *   include_fields?: string[]
//   //      * }>}
//   //      */
//   //     webhooks: [
//   //       {
//   //         topics: ['app/uninstalled'],
//   //         url: '/api/webhooks/app_uninstalled',
//   //         callback: appUninstallHandler,
//   //       },
//   //     ],

//   //     /**
//   //      * @type {import("../_developer/types/declarative.js").DeclarativeMetafieldDefinition[]}
//   //      */
//   //     metafields: [
//   //       {
//   //         owner_type: 'product',
//   //         key: 'key_name',
//   //         name: 'Last synced',
//   //         description: 'This is a description',
//   //         type: 'number_integer',
//   //         access: {
//   //           admin: 'merchant_read_write',
//   //           customer_account: 'read_write',
//   //         },
//   //         capabilities: {
//   //           admin_filterable: true,
//   //           unique_values: false,
//   //         },
//   //         validations: [
//   //           {
//   //             //Docs: https://shopify.dev/docs/apps/build/metafields/list-of-validation-options
//   //             name: 'max',
//   //             value: '10',
//   //           },
//   //           {
//   //             name: 'min',
//   //             value: '1',
//   //           },
//   //         ],
//   //       },
//   //     ],
//   //     /**
//   //      * @type {import("../_developer/types/declarative.js").DeclarativeMetaobjectDefinition[]}
//   //      */
//   //     metaobjects: [
//   //       //Support is coming soon.
//   //     ],
//   //   },
// };

export default shopify;
