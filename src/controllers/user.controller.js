
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

// REGISTER USER
const registerUser = asyncHandler(async (req, res) => {

    // STEP 1: Get user details from frontend

    const { fullName, email, username, password } = req.body;

    // STEP 2: Validate user details

    if (
        [fullName, email, username, password].some(
            (field) => typeof field !== "string" || field.trim() === ""
        )
    ) {
        throw new ApiError(400, "All fields are required");
    }

    // STEP 3: Check whether user already exists

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    const existedUser = await User.findOne({
        $or: [
            { username: normalizedUsername },
            { email: normalizedEmail }
        ]
    });

    if (existedUser) {
        throw new ApiError(
            409,
            "User with email or username already exists"
        );
    }

    // STEP 4: Check for avatar and cover image

    const avatarLocalPath = req.files?.avatar?.[0]?.path;

    let coverImageLocalPath;

    if (
        req.files &&
        Array.isArray(req.files.coverImage) &&
        req.files.coverImage.length > 0
    ) {
        coverImageLocalPath = req.files.coverImage[0].path;
    }

    // STEP 5: Check whether avatar is available

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required");
    }

    // STEP 6: Upload avatar to Cloudinary

    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar?.url && !avatar?.secure_url) {
        throw new ApiError(500, "Avatar upload failed");
    }

    // STEP 7: Upload cover image if available

    let coverImageUrl = "";

    if (coverImageLocalPath) {

        const coverImage = await uploadOnCloudinary(
            coverImageLocalPath
        );

        if (!coverImage?.url && !coverImage?.secure_url) {
            throw new ApiError(500, "Cover image upload failed");
        }

        coverImageUrl = coverImage.secure_url || coverImage.url;
    }

    // STEP 8: Create user in database

    const user = await User.create({
        fullName: fullName.trim(),

        avatar: avatar.secure_url || avatar.url,

        coverImage: coverImageUrl,

        email: normalizedEmail,

        password: password,

        username: normalizedUsername
    });

    // STEP 9: Remove password and refreshToken from response

    const createdUser = await User.findById(user._id)
        .select("-password -refreshToken");

    // STEP 10: Check whether user was created successfully

    if (!createdUser) {
        throw new ApiError(
            500,
            "Something went wrong while registering the user"
        );
    }

    // STEP 11: Return successful response

    return res.status(201).json(
        new ApiResponse(
            201,
            createdUser,
            "User registered successfully"
        )
    );

});

export { registerUser };
