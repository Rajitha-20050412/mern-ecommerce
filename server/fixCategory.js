const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const fixCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ DB Connected");

    // 🔥 Fix men's clothing → Men
    const menResult = await Product.updateMany(
      { category: "men's clothing" },
      { $set: { category: "Men" } }
    );

    console.log("Men updated:", menResult.modifiedCount);

    // 🔥 Fix women's clothing → Women
    const womenResult = await Product.updateMany(
      { category: "women's clothing" },
      { $set: { category: "Women" } }
    );

    console.log("Women updated:", womenResult.modifiedCount);

    console.log("🎉 Categories fixed successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

fixCategories();