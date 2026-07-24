const express = require("express");
const mongoose = require("mongoose");

const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const router = express.Router();
const { saveRedirectUrl } = require("../middleware");
const userController=require("../controllers/users.js")

router.route("/signup")
.get(userController.renderSignupUser)
.post(userController.signupUser)

router.route("/login")
.get(userController.renderLoginUser)
.post(saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,

    }),userController.loginUser
);

router.get("/logout", userController.logoutUser)

module.exports = router;
