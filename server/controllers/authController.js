import * as authService from "../services/authService.js";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

async function register(req, res) {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({
      message: "Registration successful. Please log in.",
      user,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    const { token, user } = await authService.login(email, password);

    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

function logout(req, res) {
  try {
    res.clearCookie("token", cookieOptions);
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function getCurrentUser(req, res) {
  res.status(200).json({
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt,
    },
  });
}

async function updateProfile(req, res) {
  try {
    const user = await authService.updateProfile(req.user.id, req.body);
    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

async function updatePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    await authService.updatePassword(
      req.user.id,
      currentPassword,
      newPassword
    );
    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}

export {
  register,
  login,
  logout,
  getCurrentUser,
  updateProfile,
  updatePassword,
};
