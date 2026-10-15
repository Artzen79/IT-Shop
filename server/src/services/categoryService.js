const db = require('../config/database');

const formatCategory = (row) => {
  if (!row) return null;
  return {
    id: Number(row.id),
    name: row.name,
    icon: row.icon || ''
  };
};

class CategoryService {
  /**
   * Fetch all categories
   */
  async getAllCategories() {
    const queryText = `SELECT id, name, icon FROM categories ORDER BY id ASC`;
    const { rows } = await db.query(queryText);
    return rows.map(formatCategory);
  }

  /**
   * Fetch single category by ID
   * @param {number} id
   */
  async getCategoryById(id) {
    const queryText = `SELECT id, name, icon FROM categories WHERE id = $1`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return formatCategory(rows[0]);
  }

  /**
   * Create category
   * @param {Object} categoryData
   */
  async createCategory(categoryData) {
    const { name, icon = '' } = categoryData;
    const queryText = `
      INSERT INTO categories (name, icon)
      VALUES ($1, $2)
      RETURNING id, name, icon
    `;
    const { rows } = await db.query(queryText, [name, icon]);
    return formatCategory(rows[0]);
  }

  /**
   * Update category
   * @param {number} id
   * @param {Object} categoryData
   */
  async updateCategory(id, categoryData) {
    const existing = await this.getCategoryById(id);
    if (!existing) return null;

    const name = categoryData.name !== undefined ? categoryData.name : existing.name;
    const icon = categoryData.icon !== undefined ? categoryData.icon : existing.icon;

    const queryText = `
      UPDATE categories
      SET name = $1, icon = $2
      WHERE id = $3
      RETURNING id, name, icon
    `;
    const { rows } = await db.query(queryText, [name, icon, id]);
    return formatCategory(rows[0]);
  }

  /**
   * Delete category
   * @param {number} id
   */
  async deleteCategory(id) {
    const queryText = `DELETE FROM categories WHERE id = $1 RETURNING id, name`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return rows[0];
  }
}

module.exports = new CategoryService();
