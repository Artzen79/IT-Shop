const db = require('../config/database');

/**
 * Format a database product row to camelCase for API consumers
 */
const formatProduct = (row) => {
  if (!row) return null;
  return {
    id: Number(row.id),
    name: row.name,
    category: row.category_id !== null && row.category_id !== undefined ? Number(row.category_id) : null,
    brand: row.brand_id !== null && row.brand_id !== undefined ? Number(row.brand_id) : null,
    price: Number(row.price),
    discount: Number(row.discount ?? 0),
    stock: Number(row.stock ?? 0),
    rating: Number(row.rating ?? 0),
    description: row.description || '',
    specification: typeof row.specification === 'string' ? JSON.parse(row.specification) : (row.specification || {}),
    images: Array.isArray(row.images) ? row.images : (row.images ? [row.images] : []),
    featured: Boolean(row.featured),
    new: Boolean(row.new),
    bestSeller: Boolean(row.best_seller ?? row.bestSeller)
  };
};

class ProductService {
  /**
   * Fetch all products matching query parameters
   * @param {Object} filters
   */
  async getAllProducts(filters = {}) {
    const conditions = [];
    const values = [];

    // Filter by Category
    const categoryId = filters.category || filters.categoryId;
    if (categoryId !== undefined && categoryId !== null && categoryId !== '') {
      values.push(parseInt(categoryId, 10));
      conditions.push(`category_id = $${values.length}`);
    }

    // Filter by Brand
    const brandId = filters.brand || filters.brandId;
    if (brandId !== undefined && brandId !== null && brandId !== '') {
      values.push(parseInt(brandId, 10));
      conditions.push(`brand_id = $${values.length}`);
    }

    // Search by name or description
    if (filters.search && filters.search.trim() !== '') {
      values.push(`%${filters.search.trim()}%`);
      conditions.push(`(name ILIKE $${values.length} OR description ILIKE $${values.length})`);
    }

    // Min price (based on discounted price)
    if (filters.minPrice !== undefined && filters.minPrice !== '') {
      values.push(parseFloat(filters.minPrice));
      conditions.push(`(price * (1 - COALESCE(discount, 0)::numeric / 100)) >= $${values.length}`);
    }

    // Max price (based on discounted price)
    if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
      values.push(parseFloat(filters.maxPrice));
      conditions.push(`(price * (1 - COALESCE(discount, 0)::numeric / 100)) <= $${values.length}`);
    }

    // Min rating
    if (filters.minRating !== undefined && filters.minRating !== '') {
      values.push(parseFloat(filters.minRating));
      conditions.push(`rating >= $${values.length}`);
    }

    // Featured filter
    if (filters.featured !== undefined && filters.featured !== '') {
      const isFeatured = String(filters.featured).toLowerCase() === 'true' || filters.featured === true || filters.featured === 1;
      values.push(isFeatured);
      conditions.push(`featured = $${values.length}`);
    }

    // New filter
    if (filters.new !== undefined && filters.new !== '') {
      const isNew = String(filters.new).toLowerCase() === 'true' || filters.new === true || filters.new === 1;
      values.push(isNew);
      conditions.push(`"new" = $${values.length}`);
    }

    // Best seller filter
    if (filters.bestSeller !== undefined && filters.bestSeller !== '') {
      const isBestSeller = String(filters.bestSeller).toLowerCase() === 'true' || filters.bestSeller === true || filters.bestSeller === 1;
      values.push(isBestSeller);
      conditions.push(`best_seller = $${values.length}`);
    }

    // WHERE clause
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Sorting
    let orderByClause = 'ORDER BY id ASC';
    switch (filters.sortBy) {
      case 'price-asc':
        orderByClause = 'ORDER BY (price * (1 - COALESCE(discount, 0)::numeric / 100)) ASC, id ASC';
        break;
      case 'price-desc':
        orderByClause = 'ORDER BY (price * (1 - COALESCE(discount, 0)::numeric / 100)) DESC, id ASC';
        break;
      case 'newest':
        orderByClause = 'ORDER BY "new" DESC, id DESC';
        break;
      case 'rating':
        orderByClause = 'ORDER BY rating DESC, id ASC';
        break;
      case 'featured':
        orderByClause = 'ORDER BY featured DESC, id ASC';
        break;
      default:
        orderByClause = 'ORDER BY id ASC';
        break;
    }

    // Pagination
    let paginationClause = '';
    if (filters.perPage) {
      const perPage = Math.max(1, parseInt(filters.perPage, 10));
      const page = Math.max(1, parseInt(filters.page || 1, 10));
      const offset = (page - 1) * perPage;

      values.push(perPage);
      const limitParamIndex = values.length;
      values.push(offset);
      const offsetParamIndex = values.length;

      paginationClause = `LIMIT $${limitParamIndex} OFFSET $${offsetParamIndex}`;
    }

    const queryText = `
      SELECT id, name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller
      FROM products
      ${whereClause}
      ${orderByClause}
      ${paginationClause}
    `;

    const { rows } = await db.query(queryText, values);
    return rows.map(formatProduct);
  }

  /**
   * Fetch a single product by ID
   * @param {number} id
   */
  async getProductById(id) {
    const queryText = `
      SELECT id, name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller
      FROM products
      WHERE id = $1
    `;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return formatProduct(rows[0]);
  }

  /**
   * Create a new product
   * @param {Object} productData
   */
  async createProduct(productData) {
    const {
      name,
      category,
      category_id,
      brand,
      brand_id,
      price,
      discount = 0,
      stock = 0,
      rating = 0,
      description = '',
      specification = {},
      images = [],
      featured = false,
      new: isNew = false,
      bestSeller,
      best_seller
    } = productData;

    const catId = category ?? category_id ?? null;
    const brId = brand ?? brand_id ?? null;
    const isBestSeller = bestSeller ?? best_seller ?? false;

    const queryText = `
      INSERT INTO products (
        name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING id, name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller
    `;

    const values = [
      name,
      catId,
      brId,
      price,
      discount,
      stock,
      rating,
      description,
      JSON.stringify(specification),
      images,
      featured,
      isNew,
      isBestSeller
    ];

    const { rows } = await db.query(queryText, values);
    return formatProduct(rows[0]);
  }

  /**
   * Update an existing product
   * @param {number} id
   * @param {Object} productData
   */
  async updateProduct(id, productData) {
    const existing = await this.getProductById(id);
    if (!existing) return null;

    const name = productData.name !== undefined ? productData.name : existing.name;
    const catId = productData.category !== undefined ? productData.category : (productData.category_id !== undefined ? productData.category_id : existing.category);
    const brId = productData.brand !== undefined ? productData.brand : (productData.brand_id !== undefined ? productData.brand_id : existing.brand);
    const price = productData.price !== undefined ? productData.price : existing.price;
    const discount = productData.discount !== undefined ? productData.discount : existing.discount;
    const stock = productData.stock !== undefined ? productData.stock : existing.stock;
    const rating = productData.rating !== undefined ? productData.rating : existing.rating;
    const description = productData.description !== undefined ? productData.description : existing.description;
    const specification = productData.specification !== undefined ? productData.specification : existing.specification;
    const images = productData.images !== undefined ? productData.images : existing.images;
    const featured = productData.featured !== undefined ? productData.featured : existing.featured;
    const isNew = productData.new !== undefined ? productData.new : existing.new;
    const isBestSeller = productData.bestSeller !== undefined ? productData.bestSeller : (productData.best_seller !== undefined ? productData.best_seller : existing.bestSeller);

    const queryText = `
      UPDATE products SET
        name = $1,
        category_id = $2,
        brand_id = $3,
        price = $4,
        discount = $5,
        stock = $6,
        rating = $7,
        description = $8,
        specification = $9,
        images = $10,
        featured = $11,
        "new" = $12,
        best_seller = $13
      WHERE id = $14
      RETURNING id, name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller
    `;

    const values = [
      name,
      catId,
      brId,
      price,
      discount,
      stock,
      rating,
      description,
      JSON.stringify(specification),
      images,
      featured,
      isNew,
      isBestSeller,
      id
    ];

    const { rows } = await db.query(queryText, values);
    return formatProduct(rows[0]);
  }

  /**
   * Delete a product by ID
   * @param {number} id
   */
  async deleteProduct(id) {
    const queryText = `
      DELETE FROM products
      WHERE id = $1
      RETURNING id, name
    `;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return rows[0];
  }
}

module.exports = new ProductService();
