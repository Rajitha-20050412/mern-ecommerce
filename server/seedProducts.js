const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const brands = ["Nike", "Adidas", "Puma", "Zara", "H&M"];

// ✅ Category-wise product types
const categoryData = {
  Men: ["T-Shirt", "Formal Shirt", "Jeans", "Jacket", "Hoodie"],
  Women: ["Dress", "Top", "Kurti", "Skirt", "Jeans"],
  Kids: ["Kids T-Shirt", "Kids Shorts", "Kids Hoodie", "Kids Dress"],
  Footwear: ["Running Shoes", "Sneakers", "Sports Shoes", "Casual Shoes"],
  Accessories: ["Backpack", "Wallet", "Watch", "Handbag"],
};

// ✅ Real images per category
const imageMap = {
  Men: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  ],
  Women: [
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    "https://images.unsplash.com/photo-1495121605193-b116b5b09a27",
  ],
  Kids: [
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  ],
  Footwear: [
    "https://images.unsplash.com/photo-1528701800489-20be3c1f1c3d",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "https://images.unsplash.com/photo-1519741497674-611481863552",
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  ],
};

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ DB Connected");

    // 🔥 Delete old products
    await Product.deleteMany();
    console.log("🗑 Old products deleted");

    let finalProducts = [];

    // 🔥 Generate 400 products (80 per category)
    Object.keys(categoryData).forEach((category) => {
      const items = categoryData[category];

      for (let i = 0; i < 80; i++) {
        const brand = brands[i % brands.length];
        const itemName = items[i % items.length];

        finalProducts.push({
          title: `${brand} ${itemName} ${i}`,
          description: `Premium ${itemName} for ${category}`,
          price: Math.floor(Math.random() * 3000) + 500,
          category: category,
          brand: brand,
          image: imageMap[category][i % imageMap[category].length] + "?w=500",
          totalStock: Math.floor(Math.random() * 50) + 10,
          averageReview: (Math.random() * 2 + 3).toFixed(1),
        });
      }
    });

    console.log("📦 Total products:", finalProducts.length);

    await Product.insertMany(finalProducts);

    console.log("🔥 Products inserted successfully");
    process.exit();

  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
};

seedProducts();