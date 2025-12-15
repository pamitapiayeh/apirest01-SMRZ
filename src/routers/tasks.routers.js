const {Router} = require("express");
const controller = require("../controllers/tasks.controller");

const router = Router();

router.get("/", controller.findAll);
router.post("/", controller.addTask);
router.delete("/:id", controller.removeTask);
router.get("/:id", controller.searchTask);
router.put("/:id", controller.updateTitle);
router.patch("/:id/toggle", controller.toggleCompleted);

module.exports = router;