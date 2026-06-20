// // const register = async (req, res) => {
// //   try {
// //     res.status(200).json({
// //       success: true,
// //       message: "Register API working"
// //     });
// //   } catch (error) {
// //     res.status(500).json({
// //       success: false,
// //       message: error.message
// //     });
// //   }
// // };

// // module.exports = {
// //  register
// // };



// const { registerUser , loginUser } = require("../services/authService");

// const register = async (req, res) => {
//   try {

//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required"
//       });
//     }

//     const user = await registerUser(
//       name,
//       email,
//       password
//     );

//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role
//       }
//     });

//   } catch (error) {

//     res.status(400).json({
//       success: false,
//       message: error.message
//     });

//   }
// };

// module.exports = {
//   register , login
// };

const {
  registerUser,
  loginUser
} = require("../services/authService");




const profile = async (req, res) => {

  res.status(200).json({
    success: true,
    user: req.user
  });

};






const register = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const user = await registerUser(
      name,
      email,
      password
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }
};

const login = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const result = await loginUser(
      email,
      password
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token: result.token,
      user: {
        id: result.user._id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role
      }
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  register,
  login,
  profile
};