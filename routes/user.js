const router = require("express").Router();
const { deleteUserById, getUsers, getUserById, updateUserById, login, signUp, uploadProfilePicture } = require("../controllers/user");
const auth = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const validator = require("../middlewares/validator");
const restrict = require("../middlewares/restrict");
const { logInSchema, signUpSchema } = require("../utils/schemas");



router.post("/login", validator(logInSchema), login);

router.post("/signup", validator(signUpSchema), signUp);

router.post("/upload-profile-picture", auth, upload.single("file"), uploadProfilePicture);

router.get("/", auth, restrict(['user', 'admin']), getUsers);

router.get("/:id", getUserById);

router.put("/:id", updateUserById);

router.delete("/:id", deleteUserById);

module.exports = router;