import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { playbookData } from "../data/playbook.js";

const router = Router();
router.use(requireAuth);

router.get("/", (req, res) => {
  return res.json({ ok: true, playbook: playbookData });
});

export default router;
