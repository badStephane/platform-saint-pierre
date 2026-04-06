"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'mass_intentions',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
});
exports.default = pool;
