import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: "950245869722-0gmf6de1hthm36g5h2s6fpbgejhpbohp.apps.googleusercontent.com",
      clientSecret: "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",
      callbackURL: "http://localhost:3000/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
        try {
          // Find or create a user in your database
          let user = await User.findOne({ googleId: profile.id });
  
          if (!user) {
            user = await User.create({
              googleId: profile.id,
              username: profile.displayName,
              email: profile.emails[0].value,
            });
            console.log(profile);
          }
  
          return done(null, user);
          //return done(null,  { success: true, redirectTo: "/dashboard" }); // Pass the user to the next middleware
        } catch (error) {
          return done(error, null);
        }
      }
    )
  );
  
  passport.serializeUser((user, done) => {
    done(null, user.id); // Save user ID in the session
  });
  
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  });
  
  export default passport;
//     async (issuer, profile, cb) => {
//       // Log the Google profile for debugging
//       console.log("Google profile:", profile);

//       // Save the user in your database if needed
//       // Example: Check if user exists, otherwise create a new one
//       const user = {
//         googleId: profile.id,
//         displayName: profile.displayName,
//         emails: profile.emails,
//       };

//       // Pass user to session
//       cb(null, user);
//     }
//   )
// );

// // Serialize and deserialize user for session management
// passport.serializeUser((user, done) => {
//   done(null, user);
// });

// passport.deserializeUser((user, done) => {
//   done(null, user);
// });
