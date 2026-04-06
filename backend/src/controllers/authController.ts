import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AdminModel } from '../models/Admin';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export class AuthController {
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      // Find admin by email
      const admin = await AdminModel.findByEmail(email);
      
      if (!admin) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Verify password
      const isValidPassword = await AdminModel.verifyPassword(admin, password);
      
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT token
      const token = jwt.sign(
        { 
          id: admin.id, 
          email: admin.email, 
          username: admin.username 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        token,
        admin: {
          id: admin.id,
          email: admin.email,
          username: admin.username
        }
      });
    } catch (error) {
      console.error('Error during login:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getProfile(req: Request, res: Response) {
    try {
      // The admin object should be attached by the auth middleware
      const admin = (req as any).admin;
      
      if (!admin) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      res.json({
        id: admin.id,
        email: admin.email,
        username: admin.username
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
