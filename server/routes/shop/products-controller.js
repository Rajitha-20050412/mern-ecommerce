const Product = require("../../models/Product");

// ✅ GET FILTERED PRODUCTS
const getFilteredProducts = async (req, res) => {
  try {
    const { category, brand } = req.query;

    let filter = {};

    // 🔥 CATEGORY FILTER (fix your issue)
    if (category) {
  filter.category = { $regex: `^${category}$`, $options: "i" };
}

    // 🔥 BRAND FILTER (optional)
    if (brand) {
      filter.brand = { $regex: brand, $options: "i" };
    }

    const products = await Product.find(filter);

    res.status(200).json({
      success: true,
      data: products,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error fetching products",
    });
  }
};

// ✅ GET SINGLE PRODUCT
const getProductDetails = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    res.status(200).json({
      success: true,
      data: product,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
    });
  }
};

module.exports = {
  getFilteredProducts,
  getProductDetails,
};