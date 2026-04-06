"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModel = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const database_1 = __importDefault(require("../config/database"));
class AdminModel {
    static async create(username, email, password) {
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const query = `
      INSERT INTO admins (username, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
        const values = [username, email, passwordHash];
        const result = await database_1.default.query(query, values);
        return this.mapRowToAdmin(result.rows[0]);
    }
    static async findByEmail(email) {
        const query = 'SELECT * FROM admins WHERE email = $1';
        const result = await database_1.default.query(query, [email]);
        if (result.rows.length === 0) {
            return null;
        }
        return this.mapRowToAdmin(result.rows[0]);
    }
    static async findByUsername(username) {
        const query = 'SELECT * FROM admins WHERE username = $1';
        const result = await database_1.default.query(query, [username]);
        if (result.rows.length === 0) {
            return null;
        }
        return this.mapRowToAdmin(result.rows[0]);
    }
    static async verifyPassword(admin, password) {
        return bcryptjs_1.default.compare(password, admin.passwordHash);
    }
    static mapRowToAdmin(row) {
        return {
            id: row.id,
            username: row.username,
            email: row.email,
            passwordHash: row.password_hash,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        };
    }
}
exports.AdminModel = AdminModel;
