
if (process.env.NODE_ENV !="production"){
require("dotenv").config()
}

const express = require("express")
const app = express()
const mongoose = require("mongoose")
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate")
const path = require("path")
const flash = require("connect-flash");
const ExpressError = require("./utils/expressError.js")
const cookieParser = require("cookie-parser");
const session = require("express-session")
const MongoStore = require("connect-mongo").default;

const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user");

const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user.js");

app.use(express.json());
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));


app.listen(8080, () => {
    console.log("port 8080 running")
})

main().catch(err => console.log(err));

async function main() {
    // await mongoose.connect('mongodb://127.0.0.1:27017/Wonderlust');
await mongoose.connect(process.env.MANGO_ATLAST);
}

const store = MongoStore.create({
    mongoUrl: process.env.MANGO_ATLAST,
    crypto: {
        secret: process.env.SCRET_CODE
    },
    touchAfter: 24 * 3600
});

const sessionOption = {
    store,
    secret: process.env.SCRET_CODE,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: new Date(Date.now() + 1000 * 60 * 60),
        maxAge: 1000 * 60 * 60,
        httpOnly: true
    }
};

store.on("error", (err) => {
    console.log("Mongo Store Error:", err);
});

app.use(session(sessionOption));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {

    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currentUser = req.user;

    next();
});


app.use("/listings", listingRouter);
app.use("/listings/:listingId/reviews", reviewRouter);
app.use("/", userRouter);



app.use((req, res, next) => {
    next(new ExpressError(404, "page not found!"));
});

// wrapAsync
app.use((err, req, res, next) => {
    let { statuscode = 500, message = "Something went wrong!" } = err;
    res.status(statuscode).render("error.ejs", { message });
});
