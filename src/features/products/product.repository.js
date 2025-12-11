import ProductModel from "./product.model.js";

class ProductRepository {
  constructor(Model) {
    this.Model = Model;
  }

  async create(productData) {
    try {
      const newProduct = new this.Model(productData);
      await newProduct.save();
      return newProduct.toObject();
    } catch (error) {
      throw new Error(`DB Error creating product: ${error.message}`);
    }
  }

  async findByName(name) {
    return this.Model.findOne({ name });
  }
}

export default new ProductRepository(ProductModel);
