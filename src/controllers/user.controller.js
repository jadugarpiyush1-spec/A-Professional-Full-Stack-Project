import { asyncHandler } from "../utils/asyncHandler.js";

const registerUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "ok", // Changed to "chai aur code" during testing; screenshot shows 500
  });
});

export { registerUser };