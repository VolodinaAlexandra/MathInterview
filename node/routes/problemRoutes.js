import express from "express";
import {
  getAllProblems,
  addProblem,
  deleteProblem,
  updateProblem,
} from "../controllers/problemController.js";
import {
  getAllSources,
} from "../controllers/sourceController.js";
import {
  getAllTopics,
} from "../controllers/topicController.js";
import {
  authorizeAdmin,
  authenticateToken,
} from "../middleware/authenticate.js";

export const problemRouter = express.Router();

problemRouter.get("/", getAllProblems);
problemRouter.get("/topic", getAllTopics);
problemRouter.get("/source", getAllSources);
problemRouter.post("/", addProblem);
problemRouter.delete("/:id", authenticateToken, authorizeAdmin, deleteProblem);
problemRouter.put("/:id", authenticateToken, authorizeAdmin, updateProblem);
