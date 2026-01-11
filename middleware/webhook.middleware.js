const crypto = require('crypto');
const { shopifyApi } = require('@shopify/shopify-api');
const { default: shopify } = require('../utils/shopify');

const validateWebhookHmac = (req, res, next) => {
  const hmac = req.headers['x-shopify-hmac-sha256'];
  console.log('🚀 ~ validateWebhookHmac ~ req:', req);

  console.log('Validating webhook HMAC...');
  if (!hmac) {
    return res.status(401).send('Missing Shopify HMAC');
  }
  console.log('Received HMAC:', hmac);
  const generatedHash = crypto
    .createHmac('sha256', process.env.SHOPIFY_CLIENT_SECRET)
    .update(req.textBody)
    .digest('base64');
  console.log('Generated HMAC:', generatedHash);
  const isValid = crypto.timingSafeEqual(Buffer.from(generatedHash, 'base64'), Buffer.from(hmac, 'base64'));
  console.log('HMAC valid:', isValid);
  if (!isValid) {
    return res.status(401).send('Invalid webhook signature');
  }
  console.log('Webhook HMAC validated successfully');

  next(); // ✅ Webhook is verified
};

const verifyHmac = (req, res, next) => {
  try {
    const generateHash = crypto
      .createHmac('SHA256', process.env.SHOPIFY_CLIENT_SECRET)
      .update(req.body)
      .digest('base64');
    const hmac = req.headers['x-shopify-hmac-sha256'];
    console.log('🚀 ~ verifyHmac ~ generateHash:', generateHash);
    console.log('🚀 ~ verifyHmac ~ hmac:', hmac);

    if (shopify.auth.safeCompare(generateHash, hmac)) {
      console.log('Webhook HMAC validated successfully');
      next();
    } else {
      return res.status(401).send();
    }
  } catch (e) {
    console.log(e);
    return res.status(401).send();
  }
};

function verifyWebhook(req, res, next) {
  const hmacHeader = req.get('X-Shopify-Hmac-Sha256');
  if (!hmacHeader) {
    return res.status(401).send('Missing HMAC header');
  }
  // ssdjfldhf
  const generatedHash = crypto
    .createHmac('sha256', process.env.SHOPIFY_CLIENT_SECRET)
    .update(req.body)
    .digest('base64');

  const isValid = crypto.timingSafeEqual(Buffer.from(generatedHash, 'base64'), Buffer.from(hmacHeader, 'base64'));

  if (!isValid) {
    console.log('Invalid HMAC. Generated:', generatedHash, 'Header:', hmacHeader);
    return res.status(401).send('Invalid HMAC');
  }

  next();
}

module.exports = {
  validateWebhookHmac,
  verifyHmac,
  verifyWebhook,
};
