import cors from '@fastify/cors';
import Fastify from 'fastify';
import fastifyMultipart from '@fastify/multipart';
import fastifyJWT from '@fastify/jwt';
import fastifyRateLimit from '@fastify/rate-limit';
import fastifyStatic from "@fastify/static";

import dotenv from 'dotenv';
import path from "path";
dotenv.config();

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: ['http://localhost:3001','http://localhost:3000','http://192.168.16.1:3000'], 
  credentials: true, 
});
await app.register(fastifyMultipart, {
  attachFieldsToBody: true,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB max
});
await app.register(fastifyStatic, {
  root: path.join(process.cwd(), "uploads"),
  prefix: "/uploads/", // accessible via http://localhost:5001/uploads/...
});

import mongoose from 'mongoose';

import adminRoutes from './routes/admin.routes.js'; 
import internRoutes from "./routes/Intern.routes.js"; 
import internshipRoutes from './routes/internship.routes.js';
import supervisorRoutes from './routes/supervisor.routes.js';

app.register(fastifyJWT,{
 secret: process.env.JWT_SECRET,
});

app.register(fastifyRateLimit, {
    max: 100,
    timeWindow: '1 minute'
});

await app.register(adminRoutes, { prefix: "/api" });
await app.register(internRoutes, { prefix: "/api" });
await app.register(internshipRoutes,{prefix:"/api"});

app.get ('/', async (request, reply) =>{
  return {status: "API is running"};
});
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connecté');

    await app.listen({ port: Number(process.env.PORT) || 3000, host: '0.0.0.0' });
    console.log('Serveur démarré');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
