import ProductService from "./product.service.js";

class ProductController {
  constructor(service) {
    this.service = service;
    this.createProduct = this.createProduct.bind(this);
  }

  async createProduct(req, res) {
    try {
      const { name, price, description } = req.body;

      const newProduct = await this.service.createProduct({
        name,
        price,
        description,
      });

      return res.status(201).json({
        message: "Product created successfully",
        product: newProduct,
      });
    } catch (error) {
      if (error.message.includes("Price") || error.message.includes("exists")) {
        return res.status(400).json({ error: error.message });
      }

      console.error("Internal Server Error:", error.message);
      return res.status(500).json({ error: "An unexpected error occurred." });
    }
  }
}

export default new ProductController(ProductService);
