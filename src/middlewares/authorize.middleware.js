const authorizeUser = (...roles)=>{
    return (req, res, next) => {
      try {
        const { role } = req.user;

        const authorize = ("admin", "manager");

        if (!roles.includes(role)) {
          return res.status(403).json({
            success: false,
            message: "You cannot access this page",
          });
        }

        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          error: error.message,
        });
      }
    };
}

export default authorizeUser