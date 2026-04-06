"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BASE_URL = exports.NABOOPAY_API_KEY = void 0;
const NABOOPAY_API_KEY = process.env.NABOOPAY_API_KEY || '';
exports.NABOOPAY_API_KEY = NABOOPAY_API_KEY;
const BASE_URL = 'https://api.naboopay.com/api/v2';
exports.BASE_URL = BASE_URL;
