import { Router } from "express";
import { getProducts, createProduct, deleteProduct } from "../controllers/productController.js";

const router = Router();

const adminCheck = (req, res, next) => {
  const pass = req.headers["x-admin-pass"];
  if (pass && pass === process.env.ADMIN_PASS) return next();
  return res.status(401).json({ error: "Unauthorized" });
};

router.get("/", getProducts);
router.post("/", adminCheck, createProduct);
router.delete("/:id", adminCheck, deleteProduct);

export default router;
