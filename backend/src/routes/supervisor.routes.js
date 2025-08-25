import {
  createSupervisor,
  getSupervisorById,
  getSupervisor,
  updateSupervisor,
  deleteSupervisor,
} from "../controllers/supervisorController.js";

export default async function supervisorRoutes(fastify) {
  fastify.post("/Supervisor", createSupervisor);
  fastify.post("/Supervisor/:cin/upload", createSupervisor);
  fastify.get("/Supervisor", getSupervisor);
  fastify.get("/Supervisor/:id",   getSupervisorById);
  fastify.put("/Supervisor/:id", updateSupervisor);
  fastify.delete("/supervisor/:id", deleteSupervisor);
}
