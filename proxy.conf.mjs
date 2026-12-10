// Proxy del servidor de desarrollo (`ng serve`) hacia la API: asi se evitan CORS y el certificado autofirmado.
// El destino sale de API_PROXY_TARGET (archivo .env opcional, ver .env.example).
import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

// La API local usa el certificado de desarrollo de ASP.NET (autofirmado): secure: false.
const proxy = { target: process.env.API_PROXY_TARGET || 'https://localhost:44340', changeOrigin: true, secure: false };

export default {
  '/simaveh': proxy,
  '/version': proxy,
  '/auth': proxy,
  '/mantenimientos-proximos': proxy,
};
