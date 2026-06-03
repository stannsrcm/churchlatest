import { config } from 'dotenv';
import { resolve } from 'path';

const envPath = resolve(process.cwd(), '.env.local');
const result = config({ path: envPath });

const pwd = process.env.ADMIN_PASSWORD;
const expected = 'StannsChurch2026!';
const bytes = Buffer.from(pwd ?? '');
console.log('Loaded:', JSON.stringify(pwd));
console.log('Expected:', JSON.stringify(expected));
console.log('Match:', pwd === expected);
console.log('Loaded hex:', bytes.toString('hex'));
console.log('Length:', pwd?.length);
