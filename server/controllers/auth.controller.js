import User from '../models/user.model.js';
import bcryptjs from 'bcryptjs';
import { errorHandler } from '../utils/error.js';
import jwt from "jsonwebtoken";

export const signup = async (req, res, next) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password || username === "" || email === "" || password === "") {
        return next(errorHandler(400, "All fields are required"));
    }

    if (username.length < 7 || username.length > 20) {
        return next(errorHandler(400, "Username must be between 7 and 20 characters long"));
    }

    if (username.includes(" ")) {
        return next(errorHandler(400, "Username cannot contain spaces"));
    }

    if (username !== username.toLowerCase()) {
        return next(errorHandler(400, "Username must be lowercase"));
    }

    if (!username.match(/^[a-zA-Z0-9]+$/)) {
        return next(errorHandler(400, "Username must contain only letters and numbers"));
    }

    if (password.length < 6) {
        return next(errorHandler(400, "Password must be 6 characters long"));
    }

    const hashedPassword = bcryptjs.hashSync(password, 10);

    const newUser  = new User({
        username,
        email,
        password: hashedPassword,
    });

    try {
        await newUser .save();
        res.json("SignUp Successful!");
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password || email === "" || password === "") {
        return next(errorHandler(400, "All Fields are Required!!"));
    }

    try {
        const validUser  = await User.findOne({ email });

        if (!validUser ) {
            return next(errorHandler(404, "User  not found!"));
        }

        const validPassword = bcryptjs.compareSync(password, validUser .password);

        if (!validPassword) {
            return next(errorHandler(400, "Invalid Password"));
        }

        const token = jwt.sign({ id: validUser ._id, isAdmin: validUser .isAdmin }, process.env.JWT_SECRET);
        const { password: pass, ...rest } = validUser ._doc;

        res.status(200).cookie("access_token", token, {
            httpOnly: true,
        }).json(rest);
    } catch (error) {
        next(error);
    }
};
export const getUserInfo = async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) {
        return next(errorHandler(404, "User not found!"));
      }
      res.status(200).json({ username: user.username });
    } catch (error) {
      next(error);
    }
  };

  export const googleCallback = (req, res) => {
    try {
      const token = jwt.sign(
        { id: req.user._id, email: req.user.email, isAdmin: req.user.isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
  
      // Set the token as a cookie
      res.cookie("access_token", token, { httpOnly: true });
  
      // Redirect to the dashboard
      res.redirect("http://localhost:5173/dashboard");
    } catch (error) {
      res.status(500).json({ success: false, message: "Authentication failed" });
    }
  };


// // export const googleCallback = (req, res) => {
// //   try {
// //     // Generate a JWT token after successful authentication
// //     const token = jwt.sign(
// //       { id: req.user._id, email: req.user.email, isAdmin: req.user.isAdmin },
// //       process.env.JWT_SECRET,
// //       { expiresIn: "7d" }
// //     );

// //     // Respond with token or set a cookie
// //     res
// //       .status(200)
// //       .cookie("access_token", token, { httpOnly: true })
// //       .json({ success: true, token, user: req.user })
// //       .redirect("http://localhost:5173/dashboard");
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Authentication failed" });
// //   }
// // };
// export const googleCallback = async (req, res) => {
//   try {
//     // Check if the user has been authenticated and a response has already been sent
//     if (res.headersSent) {
//       return; // Exit if a response has already been sent.
//     }

//     // Generate a JWT token after successful authentication
//     const token = jwt.sign(
//       { id: req.user._id, email: req.user.email, isAdmin: req.user.isAdmin },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     // Respond with token or set a cookie
//     res
//       .status(200)
//       .cookie("access_token", token, { httpOnly: true })
//       .json({ success: true, token, user: req.user });

//     // Return to avoid any further code execution
//     return;

//   } catch (error) {
//     // If an error occurs, handle it and send a response
//     if (!res.headersSent) {
//       res.status(500).json({ success: false, message: "Authentication failed" });
//     }
//   }
// };
  