const { execSync } = require('child_process');
const path = require('path');

const STRIPE_PRODUCTS = {
  starter: 'prod_Tt9CTEiP9vTr20',
  professional: 'prod_Tt9DZtpKGdXPCL', // Assuming professional is Pro
  unlimited: 'prod_Tt9DEeb6dRaUFs'
};

const scriptPath = path.join(__dirname, 'createPricesAndLink.js');

for (const [plan, productId] of Object.entries(STRIPE_PRODUCTS)) {
  console.log(`Setting up prices for plan: ${plan} with Product ID: ${productId}`);
  try {
    execSync(`node ${scriptPath} --plan ${plan} --product ${productId}`, { stdio: 'inherit' });
    console.log(`Successfully configured ${plan} plan.\n`);
  } catch (error) {
    console.error(`Failed to configure ${plan} plan.`);
  }
}
