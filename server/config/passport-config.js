import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oidc";

passport.use(
  new GoogleStrategy(
    {
      clientID: "950245869722-0gmf6de1hthm36g5h2s6fpbgejhpbohp.apps.googleusercontent.com",
      clientSecret: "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",
      callbackURL: "http://localhost:3000/login/federated/google/callback",
    },
    async (issuer, profile, cb) => {
      // Log the Google profile for debugging
      console.log("Google profile:", profile);

      // Save the user in your database if needed
      // Example: Check if user exists, otherwise create a new one
      const user = {
        googleId: profile.id,
        displayName: profile.displayName,
        emails: profile.emails,
      };

      // Pass user to session
      cb(null, user);
    }
  )
);

// Serialize and deserialize user for session management
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});
