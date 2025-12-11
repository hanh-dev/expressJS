import ProductRepository from "./product.repository.js";

class ProductService {
  constructor(repository) {
    this.repository = repository;
  }

  async createProduct(productData) {
    const { name, price, description } = productData;

    if (price <= 0) {
      throw new Error("Price must be a positive value.");
    }

    const existingProduct = await this.repository.findByName(name);
    if (existingProduct) {
      throw new Error(`Product with name '${name}' already exists.`);
    }

    const createdProduct = await this.repository.create({
      name,
      price,
      description,
    });

    return createdProduct;
  }
}

export default new ProductService(ProductRepository);
