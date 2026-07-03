import { registerService, loginService, refreshTokenService } from "../services/auth.service.js";

const registerUser = async (req, res) => {
  const result = await registerService(req.body);

  return res.status(201).json({
    success: true,
    message: "User Created Successfully",
    data: result,
  });
};

const loginUser = async (req, res) => {
    const { accessToken, refreshToken } = await loginService(req.body);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
};

const logoutUser = async (req, res) => {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successfully",
    });

};

const refreshToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  const accessToken = await refreshTokenService(refreshToken)

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.status(200).json({
    success: true,
    message: "Token Refresh Successfully",
  });
}

export { registerUser, loginUser, logoutUser, refreshToken };
