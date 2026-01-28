import express from "express";
import groupController from "../Controller/groupController.js";
import AuthMiddleware from "../Middleware/authMiddleware.js";
const router = express.Router();

router.use(AuthMiddleware.protect);

router.post("/create", groupController.create);
router.put("/:groupId/update", groupController.update);
router.post("/:groupId/add-member", groupController.addMember);
router.delete("/:groupId/remove-member", groupController.remove);
// router.post("/create", groupController.create);
// router.post("/create", groupController.create);


export default router;
