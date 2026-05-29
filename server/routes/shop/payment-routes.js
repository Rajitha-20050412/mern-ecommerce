const express = require("express");
const router = express.Router();

const paypal = require("../../helpers/paypal");
router.post("/create-payment", async (req, res) => {

  const create_payment_json = {
    intent: "sale",

    payer: {
      payment_method: "paypal",
    },

    redirect_urls: {
      return_url: "http://localhost:5173/shop/payment-success",

      cancel_url: "http://localhost:5173/shop/checkout",
    },

    transactions: [
      {
        amount: {
          currency: "USD",
          total: "10",
        },

        description: "Product Purchase",
      },
    ],
  };

  paypal.payment.create(create_payment_json, function (error, payment) {

    if (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Payment failed",
      });
    } else {
      return res.json(payment);
    }
  });
});

module.exports = router;