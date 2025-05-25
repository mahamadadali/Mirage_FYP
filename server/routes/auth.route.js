import express from "express";
import passport from "passport";
import { signup, login, googleCallback, getUser, markFirstLoginComplete } from "../controllers/auth.controller.js";
import { verifyUser } from '../utils/verifyUser.js';

const router = express.Router();



router.post("/markFirstLoginComplete", verifyUser, markFirstLoginComplete);
// Route to start Google OAuth login
router.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
  );
  
  // Callback route for Google to redirect to after login
  router.get(
    "/google/callback",
    passport.authenticate("google", { session: true }),
    googleCallback
  );

  // Logout route
router.get("/logout", (req, res) => {
    req.logout(() => {
      res.redirect("/");
    });
  });
  
  
  router.post("/signup", signup);
  router.post("/login", login);
  router.get("/user", getUser);
  
  export default router;
