const { promisify } = require("util");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const AppDataSource = require("./../data-source");
const User = require("./../entity/user");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/appError");

// Sign a JWT for a given user ID
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

//  Create and send JWT token along with user data
const createSendToken = (user, statusCode, res) => {
  const token = signToken(user.id);

  // Exclude password field from response
  user.password = undefined;

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = catchAsync(async (req, res, next) => {
  const userRepository = AppDataSource.getRepository(User);

  const newUser = userRepository.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    city: req.body.city,
    country: req.body.country,
  });

  await userRepository.save(newUser);

  // Send JWT token with response
  createSendToken(newUser, 201, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const userRepository = AppDataSource.getRepository(User);
  const { email, password } = req.body;

  // 1) Check if email and password were provided
  if (!email || !password) {
    return next(new AppError("Please provide email and password!", 400));
  }

  // 2) Find user by email and explicitly select the password field
  const user = await userRepository
    .createQueryBuilder("user")
    .addSelect("user.password")
    .where("user.email = :email", { email })
    .getOne();

  // if (!user || !(await bcrypt.compare(password, user.password))) {
  //   return next(new AppError("Incorrect Email or Password", 401));
  // }

  // If user not found or password is invalid → deny access
  if (!user || password !== user.password) {
    return next(new AppError("Incorrect Email or Password", 401));
  }

  createSendToken(user, 200, res);
});

// Protect routes (verify JWT and check if user still exists)
exports.protect = catchAsync(async (req, res, next) => {
  let token;
  const userRepository = AppDataSource.getRepository(User);

  // 1) Extract token from Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // If no token is found → block access
  if (!token) {
    return next(
      new AppError("You are not logged in! Please log in to get access.", 401)
    );
  }

  // 2) Verify token and decode payload (check validity + expiration)
  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  // 3) Check if the user still exists in the database
  const freshUser = await userRepository.findOneBy({ id: decoded.id });
  if (!freshUser) {
    return next(
      new AppError("The user belonging to this token no longer exists!", 401)
    );
  }

  // 4) Grant access → attach the user object to the request
  req.user = freshUser;
  next();
});

exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    // If the logged-in user's role is not in the allowed roles → deny access
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", 403)
      );
    }
    // Otherwise, allow the request to proceed
    next();
  };
};

exports.getAllUser = catchAsync(async (req, res, next) => {
  const userRepository = AppDataSource.getRepository(User);

  const alluser = await userRepository.find();

  res.status(200).json({
    status: "success",
    data: {
      alluser,
    },
  });
});

exports.getMe = catchAsync(async (req, res, next) => {
  const userRepository = AppDataSource.getRepository(User);

  const user = await userRepository.findOneBy({ id: req.user.id });

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

exports.getUserById = catchAsync(async (req, res, next) => {
  const userRepository = AppDataSource.getRepository(User);

  const user = await userRepository.findOneBy({ id: req.params.id });

  if (!user) {
    return next(new AppError("No user found with that ID", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});
