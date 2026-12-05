import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import sendEmail from "../utils/sendEmail.js";
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: "User already exists",
                success: false
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await User.create({
            name: name,
            email: email,
            password: hashedPassword,
            role: role,
            isApproed: role === "seller" ? false : true,
            verificationToken
        });

        try {
            await sendEmail({
                email,
                subject: "verify your email - Real State Platform",
                message: `<p>Your email verification code is <strong>${verificationToken}</strong></p><p>please enter this code on verification page to activate your account</p>`
            })

        } catch (emailError) {
            console.error("failed to send verification email", emailError);
        }
        res.status(201).json({
            message: "User registered. Please check email for the verification code.",
            user: {
                email: user.email,
                name: user.name,
                role: user.role
            }
        })
    }

    catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}


export const login = async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user =  User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "invalid email or password",
                success: false
            })
        }

        if (!user.isVerified) {
            return res.status(403).json({
                message: "please verify your email or contact the support"
            });
        }

        const isMatch =  bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "invalid email or password",
                success: false
            })
        }

        if (user.isBlocked) {
            return res.status(403).json(
                {
                    message: "your account has been blocked. please contact support",
                    success: false
                })
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: "7d"
        });

        res.JSON({
            message: "login successful",
            token,
            user

        })


    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


export const getMe = async(req, res) =>{
    try {
        const user = await User.findById(req.user.id).select("-password");
        if(!user){
            return res.status(404).json({
                message: "user not found"
            })
        }

        res.json({
            success : true,
            user
        })
        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })        
    }
}


// verify the email

export const verifyEmail = async(req,res)=>{
    try {
        const{email,code} = req.body;

        if(!email || !code){
            return res.status(400).json({
                message: "email and code are required"
            })
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message: " user not found"
            })
        }

        if(user.isVerified){
            return res.status(400).json({
                message: " email already verified"
            })
        }

        if(user.verificationToken !==code){
            return res.status(400).json({
                message : " Invalid verification code."
            })
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        await user.save();
        return res.status(200).json({
            message : "email verified successfully",
            success : true
        })
        
    } catch (error) {
        return res.status(500).json({
            message : error.message,
            success : false
        })       
    }
}


// Forgot Password


export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "No user found with that email address" });
        }

        const resetToken = crypto.randomBytes(20).toString("hex");
        const resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 mins

        user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
        user.resetPasswordExpire = resetPasswordExpire;
        await user.save();

        const clientUrl = "http://localhost:5173";
        const resetUrl = `${clientUrl}/reset-password/${resetToken}`;
        const message = `
            <h2>Password Reset Request</h2>
            <p>You requested a password reset. Please click on the link below to reset your password:</p>
            <a href="${resetUrl}" clicktracking="off">${resetUrl}</a>
            <p>This link will expire in 15 minutes.</p>
        `;

        try {
            await sendEmail({
                email: user.email,
                subject: "Password Reset - Real Estate Platform",
                message,
            });
            res.status(200).json({ message: "Password reset email sent", success: true });
        } catch (error) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
            return res.status(500).json({ message: "Could not send email", success: false });
        }
    } catch (err) {
        res.status(500).json({ message: err.message, success: false });
    }
};



export const resetPassword = async(req,res)=>{
    try {
        const {token} = req.params;
        const {password} = req.body;

        const resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");

        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: {$gt: Date.now()}
        })

        if(!user){
            return res.status(400).json({message: "invalid or expired reset token",
                success : false
            })
        }

        user.password = await bcrypt.hash(password,10);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();res.status(200).json({
            message : "password updated successfully",
            success : true
        })

    } catch (error) {

        return res.status(500).json({
            message : error.message,
            success : false
        })
        
    }
}