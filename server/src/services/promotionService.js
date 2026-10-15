const db = require('../config/database');

const formatPromotion = (row) => {
  if (!row) return null;

  const formatDate = (dateVal) => {
    if (!dateVal) return null;
    if (dateVal instanceof Date) {
      const year = dateVal.getFullYear();
      const month = String(dateVal.getMonth() + 1).padStart(2, '0');
      const day = String(dateVal.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    return String(dateVal).split('T')[0];
  };

  return {
    id: Number(row.id),
    title: row.title,
    description: row.description || '',
    discount: Number(row.discount ?? 0),
    startDate: formatDate(row.start_date),
    endDate: formatDate(row.end_date),
    active: Boolean(row.active),
    productIds: Array.isArray(row.product_ids) ? row.product_ids.map(Number) : []
  };
};

class PromotionService {
  /**
   * Fetch all promotions, optionally filtered by active status
   * @param {Object} filters
   */
  async getAllPromotions(filters = {}) {
    let queryText = `
      SELECT id, title, description, discount, start_date, end_date, active, product_ids
      FROM promotions
    `;
    const values = [];

    if (filters.active !== undefined && filters.active !== '') {
      const isActive = String(filters.active).toLowerCase() === 'true' || filters.active === true || filters.active === 1;
      values.push(isActive);
      queryText += ` WHERE active = $1`;
    }

    queryText += ` ORDER BY id ASC`;
    const { rows } = await db.query(queryText, values);
    return rows.map(formatPromotion);
  }

  /**
   * Fetch single promotion by ID
   * @param {number} id
   */
  async getPromotionById(id) {
    const queryText = `
      SELECT id, title, description, discount, start_date, end_date, active, product_ids
      FROM promotions
      WHERE id = $1
    `;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return formatPromotion(rows[0]);
  }

  /**
   * Create promotion
   * @param {Object} promotionData
   */
  async createPromotion(promotionData) {
    const {
      title,
      description = '',
      discount = 0,
      startDate,
      start_date,
      endDate,
      end_date,
      active = true,
      productIds = [],
      product_ids = []
    } = promotionData;

    const sDate = startDate ?? start_date ?? null;
    const eDate = endDate ?? end_date ?? null;
    const pIds = (productIds && productIds.length ? productIds : product_ids) || [];

    const queryText = `
      INSERT INTO promotions (title, description, discount, start_date, end_date, active, product_ids)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, title, description, discount, start_date, end_date, active, product_ids
    `;
    const values = [title, description, discount, sDate, eDate, active, pIds];
    const { rows } = await db.query(queryText, values);
    return formatPromotion(rows[0]);
  }

  /**
   * Update promotion
   * @param {number} id
   * @param {Object} promotionData
   */
  async updatePromotion(id, promotionData) {
    const existing = await this.getPromotionById(id);
    if (!existing) return null;

    const title = promotionData.title !== undefined ? promotionData.title : existing.title;
    const description = promotionData.description !== undefined ? promotionData.description : existing.description;
    const discount = promotionData.discount !== undefined ? promotionData.discount : existing.discount;
    const sDate = promotionData.startDate !== undefined ? promotionData.startDate : (promotionData.start_date !== undefined ? promotionData.start_date : existing.startDate);
    const eDate = promotionData.endDate !== undefined ? promotionData.endDate : (promotionData.end_date !== undefined ? promotionData.end_date : existing.endDate);
    const active = promotionData.active !== undefined ? promotionData.active : existing.active;
    const pIds = promotionData.productIds !== undefined ? promotionData.productIds : (promotionData.product_ids !== undefined ? promotionData.product_ids : existing.productIds);

    const queryText = `
      UPDATE promotions
      SET title = $1, description = $2, discount = $3, start_date = $4, end_date = $5, active = $6, product_ids = $7
      WHERE id = $8
      RETURNING id, title, description, discount, start_date, end_date, active, product_ids
    `;
    const values = [title, description, discount, sDate, eDate, active, pIds, id];
    const { rows } = await db.query(queryText, values);
    return formatPromotion(rows[0]);
  }

  /**
   * Delete promotion
   * @param {number} id
   */
  async deletePromotion(id) {
    const queryText = `DELETE FROM promotions WHERE id = $1 RETURNING id, title`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return rows[0];
  }
}

module.exports = new PromotionService();
