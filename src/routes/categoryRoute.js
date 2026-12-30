import { Router } from "express";
import categoryController from "../controllers/categoryController.js";
import auth from "../middleware/auth.js";


const router = Router()

router.get("/categories" , categoryController.GetAll)
router.post("/categories" , auth.authUser , categoryController.CreateCategory)
router.patch("/categories/:id" , auth.authUser , categoryController.UpdateCategory)
router.delete("/categories/:id" , auth.authUser , categoryController.DeleteCategory)

export default router
