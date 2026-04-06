"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const Admin_1 = require("../models/Admin");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
class AuthController {
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ error: 'Email and password are required' });
            }
            // Find admin by email
            const admin = await Admin_1.AdminModel.findByEmail(email);
            if (!admin) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            // Verify password
            const isValidPassword = await Admin_1.AdminModel.verifyPassword(admin, password);
            if (!isValidPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            // Generate JWT token
            const token = jsonwebtoken_1.default.sign({
                id: admin.id,
                email: admin.email,
                username: admin.username
            }, JWT_SECRET, { expiresIn: '24h' });
            res.json({
                token,
                admin: {
                    id: admin.id,
                    email: admin.email,
                    username: admin.username
                }
            });
        }
        catch (error) {
            console.error('Error during login:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async getProfile(req, res) {
        try {
            // The admin object should be attached by the auth middleware
            const admin = req.admin;
            if (!admin) {
                return res.status(401).json({ error: 'Unauthorized' });
            }
            res.json({
                id: admin.id,
                email: admin.email,
                username: admin.username
            });
        }
        catch (error) {
            console.error('Error fetching profile:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.AuthController = AuthController;
