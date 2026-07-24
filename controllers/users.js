const User = require("../models/user.js");

module.exports.renderSignupUser=(req, res) => {
    res.render("./users/signup");
}

module.exports.signupUser=async (req, res) => {
        try {
            const { email, username, password } = req.body;
            const newUser = new User({ email, username });
            const registerdUser = await User.register(newUser, password);
            req.login(registerdUser, (e)=> {
                if (e) {
                    return next(e)
                }
                 req.flash("success", "Welcome to Wonderlust!");
                return res.redirect("/listings")
            })
        } catch (e) {
            req.flash("error", e.message);
            res.redirect("/signup");
        }
    }


    module.exports.renderLoginUser=(req, res) => {
    res.render("users/login");
}

module.exports.loginUser=(req, res) => {
       req.flash("success", "Welcome back!");
        const redirectUrl = res.locals.redirectUrl || "/listings";
        delete req.session.redirectUrl
        res.redirect(redirectUrl);
    }

    module.exports.logoutUser=(req, res, next) => {
    req.logOut(((e) => {
        if (e) {
            return next(e)
        }
        req.flash("success", "You logged out!")
        res.redirect("/listings")
    }))

}