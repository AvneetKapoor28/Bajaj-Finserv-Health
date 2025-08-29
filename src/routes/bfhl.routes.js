import express from "express";
import { getBfhl, postBfhl } from "../controllers/bfhl.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { postSchema } from "../utils/validators.js";

const router = express.Router();

router.get("/bfhl", getBfhl);
router.post("/bfhl", validateBody(postSchema), postBfhl);

export default router;
