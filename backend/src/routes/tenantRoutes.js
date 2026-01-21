import express from "express";
import {
  createTenant,
  deleteTenant,
  getTenant,
  UpdateTenant,
} from "../controllers/tenantController.js";
const router = express.Router();
router.get("/", getTenant);
router.post("/", createTenant);

router.put("/:id", UpdateTenant);

router.delete("/:id", deleteTenant);
export default router;
