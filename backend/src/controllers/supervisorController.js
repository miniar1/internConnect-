import { Supervisor } from "../models/supervisorModel.js";

//create supprv
export const createSupervisor = async (req, reply) => {
    try {
     const supervisor = await Supervisor.create(req.body);
     reply.code(201).send(supervisor);   
    }
    catch (err) {
        reply.code(500).send({error: err.message});
    }
};
export const getSupervisorById = async (req, reply) => {
  try {
    const supervisor = await Supervisor.findById(req.params.id);
    if (!supervisor) return reply.code(404).send({ message: "Supervisor not found" });
    reply.send(supervisor);
  } catch (err) {
    reply.code(500).send({ error: err.message });
  }
};
export const getSupervisor = async (req, reply) => {
  try {
    const supervisor = await Supervisor.find();
    reply.send(supervisor);
  } catch (err) {
    reply.code(500).send({ error: err.message });
  }
};

export const updateSupervisor = async (req,reply) => {
    try {
     const supervisor = await Supervisor.findByIdAndUpdate(req.params.id, req.body, {new: true});
     if (!supervisor) return reply.code(404).send({ message: "Supervisor not found" });
     reply.send({ message: "Supervisor upDated successfully" });
    }catch(err){
        reply.code(500).send({error: err.message});
    }
};
export const deleteSupervisor = async (req,reply) => {
    try {
        const supervisor = await Supervisor.findByIdAndDelete(req.params.id);
        reply.send({message:"Supervisor deleted successfully" });
    }catch(err){
        reply.code(500).send({error: err.message});
    }
};