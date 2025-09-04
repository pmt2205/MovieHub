import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

export const authenticateUser = async (req, res, next) => {
  try {
    const token = req.cookies.token; // lấy token từ cookie
    if (!token) return res.status(401).json({ success: false, message: "Chưa đăng nhập" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ success: false, message: "Người dùng không tồn tại" });

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Token không hợp lệ" });
  }
};
