const router = require("express").Router();
const { deleteUserById, getUsers, createUser, getUserById, updateUserById } = require("../controllers/user");
const User = require("../models/user");

router.get("/", getUsers);

router.get("/:id", getUserById);

router.post("/", createUser);

router.put("/:id", updateUserById);

router.delete("/:id", deleteUserById);

module.exports = router;