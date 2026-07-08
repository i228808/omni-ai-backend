const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { connectDB } = require('../config/database');
const SubscriptionPlan = require('../models/SubscriptionPlan');

(async () => {
  try {
    await connectDB();
    const plans = await SubscriptionPlan.find({});
    console.log('Plans:', plans);
    if (plans.length === 0) {
      console.log('No plans found, creating them...');
      await SubscriptionPlan.create([
        {
          name: 'starter',
          isActive: true,
          price: { monthly: 15, yearly: 150 },
          currency: 'usd',
          features: ['Feature 1']
        },
        {
          name: 'professional',
          isActive: true,
          price: { monthly: 50, yearly: 500 },
          currency: 'usd',
          features: ['Feature 1', 'Feature 2']
        },
        {
          name: 'unlimited',
          isActive: true,
          price: { monthly: 150, yearly: 1500 },
          currency: 'usd',
          features: ['Feature 1', 'Feature 2', 'Feature 3']
        }
      ]);
      console.log('Plans created!');
    }
    await mongoose.connection.close();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
