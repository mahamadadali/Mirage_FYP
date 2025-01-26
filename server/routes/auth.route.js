import express from "express";
import passport from "passport";
import { signup, login, googleCallback, getUser } from "../controllers/auth.controller.js";


const router = express.Router();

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

// // Redirect user to Google for authentication
// router.get("/federated/google", passport.authenticate("google", { scope: ["email", "profile"] }));

// //Handle callback from Google after authentication
// router.get(
//   "/federated/google/callback",
//   passport.authenticate("google", { failureRedirect: "/" }),
//   (req, res) => {
//     // Successful authentication
//     res.redirect("http://localhost:5173/dashboard");
//   }
// );

//   router.get("/google/callback", 
//     passport.authenticate("google", { failureRedirect: "/login" }),
//     (req, res) => {
//       // Redirect or respond once the user is authenticated
//       res.redirect("/dashboard"); // Or send a response with the user data
//     }
//   );
  


