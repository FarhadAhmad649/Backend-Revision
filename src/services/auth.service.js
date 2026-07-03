import bcrypt from "bcryptjs";
import User from "../modles/user.js";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

// ..........................................  Registering User ..............
export const registerService = async (data) => {
  const { name, email, password } = data;

  // check existing user
  const userExist = await User.findOne({ email });

  if (userExist) {
    throw new AppError("Email already exists", 409);
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  // return safe data
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

// .......................................... Login User ..............
export const loginService = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const hashedPassword = user.password;

  const passwordExist = await bcrypt.compare(password, hashedPassword);

  if (!passwordExist) {
    throw new AppError("Invalid credentials", 401);
  }

  const jwtSecret = process.env.JWT_ACCESS_SECRET;

  if (!jwtSecret) {
    throw new AppError("JWT_SECRET is not set in environment", 500);
  }

  const accessToken = jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: "15m",
    },
  );

  const refreshToken = jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: "15d",
    },
  );

  return {
    accessToken,
    refreshToken,
  };
};

// ........................................ Refresh Token ..............
export const refreshTokenService = async (refreshToken) => {

  if (!refreshToken) {
    throw new AppError("JWT_REFRESH_SECRET is not set in environment", 401);
  }

  const decoded = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET
  )

  const accessToken = jwt.sign(
    {
      userId: decoded.userId,
      role: decoded.role,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return {
    accessToken,
  };

}