const express = require('express');
const router = express.Router();

const {
    create,
    findAll,
    findOne,
    update,
    remove
} = require("../controllers/student.controller");

router.post("/students", create);
router.get("/students", findAll);
router.get("/students/:id", findOne);
router.put("/students/:id", update);
router.delete("/students/:id", remove);

module.exports = router;