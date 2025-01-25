import express from "express";
import passport from "passport";
import { signup, login } from "../controllers/auth.controller.js";
import { Link, useNavigate } from 'react-router-dom';


const router = express.Router();

// Redirect user to Google for authentication
router.get("/federated/google", passport.authenticate("google", { scope: ["email", "profile"] }));

//Handle callback from Google after authentication
router.get(
  "/federated/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    // Successful authentication
    res.redirect("http://localhost:5173/dashboard");
  }
);


  

// Logout route
router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});


router.post("/signup", signup);
router.post("/login", login);

export default router;
