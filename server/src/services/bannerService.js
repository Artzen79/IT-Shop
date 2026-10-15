const db = require('../config/database');

const formatBanner = (row) => {
  if (!row) return null;
  return {
    id: Number(row.id),
    title: row.title,
    subtitle: row.subtitle || '',
    image: row.image,
    link: row.link || '',
    active: Boolean(row.active)
  };
};

class BannerService {
  /**
   * Fetch all banners, optionally filtered by active status
   * @param {Object} filters
   */
  async getAllBanners(filters = {}) {
    let queryText = `SELECT id, title, subtitle, image, link, active FROM banners`;
    const values = [];

    if (filters.active !== undefined && filters.active !== '') {
      const isActive = String(filters.active).toLowerCase() === 'true' || filters.active === true || filters.active === 1;
      values.push(isActive);
      queryText += ` WHERE active = $1`;
    }

    queryText += ` ORDER BY id ASC`;
    const { rows } = await db.query(queryText, values);
    return rows.map(formatBanner);
  }

  /**
   * Fetch banner by ID
   * @param {number} id
   */
  async getBannerById(id) {
    const queryText = `SELECT id, title, subtitle, image, link, active FROM banners WHERE id = $1`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return formatBanner(rows[0]);
  }

  /**
   * Create banner
   * @param {Object} bannerData
   */
  async createBanner(bannerData) {
    const {
      title,
      subtitle = '',
      image,
      link = '',
      active = true
    } = bannerData;

    const queryText = `
      INSERT INTO banners (title, subtitle, image, link, active)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, title, subtitle, image, link, active
    `;
    const { rows } = await db.query(queryText, [title, subtitle, image, link, active]);
    return formatBanner(rows[0]);
  }

  /**
   * Update banner
   * @param {number} id
   * @param {Object} bannerData
   */
  async updateBanner(id, bannerData) {
    const existing = await this.getBannerById(id);
    if (!existing) return null;

    const title = bannerData.title !== undefined ? bannerData.title : existing.title;
    const subtitle = bannerData.subtitle !== undefined ? bannerData.subtitle : existing.subtitle;
    const image = bannerData.image !== undefined ? bannerData.image : existing.image;
    const link = bannerData.link !== undefined ? bannerData.link : existing.link;
    const active = bannerData.active !== undefined ? bannerData.active : existing.active;

    const queryText = `
      UPDATE banners
      SET title = $1, subtitle = $2, image = $3, link = $4, active = $5
      WHERE id = $6
      RETURNING id, title, subtitle, image, link, active
    `;
    const { rows } = await db.query(queryText, [title, subtitle, image, link, active, id]);
    return formatBanner(rows[0]);
  }

  /**
   * Delete banner
   * @param {number} id
   */
  async deleteBanner(id) {
    const queryText = `DELETE FROM banners WHERE id = $1 RETURNING id, title`;
    const { rows } = await db.query(queryText, [id]);
    if (rows.length === 0) return null;
    return rows[0];
  }
}

module.exports = new BannerService();
