const db = require('../config/database');

const formatBrand = (row) => {
  if (!row) return null;
  return {
    id: Number(row.id),
    name: row.name,
    logo: row.logo || ''
  };
};

class BrandService {
  /**
   * Fetch all brands
   */
  async getAllBrands() {
    const queryText = `SELECT id, name, logo FROM brands ORDER BY id ASC`;
    const { rows } = await db.query(queryText);
    return rows.map(formatBrand);
  }

  /**
   * Fetch single brand by ID
   * @param {number} id
   */
  async getBrandById(id) {
    const queryText = `SELECT id, name, logo FROM brands WHERE id = $1`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return formatBrand(rows[0]);
  }

  /**
   * Create brand
   * @param {Object} brandData
   */
  async createBrand(brandData) {
    const { name, logo = '' } = brandData;
    const queryText = `
      INSERT INTO brands (name, logo)
      VALUES ($1, $2)
      RETURNING id, name, logo
    `;
    const { rows } = await db.query(queryText, [name, logo]);
    return formatBrand(rows[0]);
  }

  /**
   * Update brand
   * @param {number} id
   * @param {Object} brandData
   */
  async updateBrand(id, brandData) {
    const existing = await this.getBrandById(id);
    if (!existing) return null;

    const name = brandData.name !== undefined ? brandData.name : existing.name;
    const logo = brandData.logo !== undefined ? brandData.logo : existing.logo;

    const queryText = `
      UPDATE brands
      SET name = $1, logo = $2
      WHERE id = $3
      RETURNING id, name, logo
    `;
    const { rows } = await db.query(queryText, [name, logo, id]);
    return formatBrand(rows[0]);
  }

  /**
   * Delete brand
   * @param {number} id
   */
  async deleteBrand(id) {
    const queryText = `DELETE FROM brands WHERE id = $1 RETURNING id, name`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return rows[0];
  }
}

module.exports = new BrandService();
