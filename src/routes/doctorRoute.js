import { Router } from "express";
import doctorController from "../controllers/doctorController.js";
import auth from "../middleware/auth.js";


const router = Router();

router.get("/doctors" , doctorController.GetAll)
router.get("/doctors/:id" , doctorController.GetOne)
router.post("/doctors" , auth.authUser , doctorController.CreateDoctor)
router.patch("/doctors/:id" , auth.authUser , doctorController.UpdateDoctor)
router.delete("/doctors/:id" , auth.authUser , doctorController.DeleteDoctor)

export default router;
