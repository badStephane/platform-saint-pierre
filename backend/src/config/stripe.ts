import dotenv from 'dotenv';

// S'assurer que les variables d'environnement sont chargées,
// même si ce fichier est importé avant `dotenv.config()` dans index.ts
dotenv.config();

const NABOOPAY_API_KEY = process.env.NABOOPAY_API_KEY || '';
const BASE_URL = 'https://api.naboopay.com/api/v2';

export { NABOOPAY_API_KEY, BASE_URL };
