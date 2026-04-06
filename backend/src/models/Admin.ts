import bcrypt from 'bcryptjs';
import pool from '../config/database';
import { Admin } from '../types';

export class AdminModel {
  static async create(username: string, email: string, password: string): Promise<Admin> {
    const passwordHash = await bcrypt.hash(password, 10);
    
    const query = `
      INSERT INTO admins (username, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    
    const values = [username, email, passwordHash];
    const result = await pool.query(query, values);
    
    return this.mapRowToAdmin(result.rows[0]);
  }

  static async findByEmail(email: string): Promise<Admin | null> {
    const query = 'SELECT * FROM admins WHERE email = $1';
    const result = await pool.query(query, [email]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToAdmin(result.rows[0]);
  }

  static async findByUsername(username: string): Promise<Admin | null> {
    const query = 'SELECT * FROM admins WHERE username = $1';
    const result = await pool.query(query, [username]);
    
    if (result.rows.length === 0) {
      return null;
    }
    
    return this.mapRowToAdmin(result.rows[0]);
  }

  static async verifyPassword(admin: Admin, password: string): Promise<boolean> {
    return bcrypt.compare(password, admin.passwordHash);
  }

  private static mapRowToAdmin(row: any): Admin {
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
