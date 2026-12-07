import Inquiry from "../models/inquiry.model.js";
import Property from "../models/property.model.js";



//buyer send inquiry

export const sendInquiry = async (req, res) => {
    try {

        const { propertyId, message } = req.body;
        const property = await Property.findById(propertyId).populate("seller");

        if (!property) {
            res.status(404).json({
                success: false,
                messge: "property not found"
            })
        }

        const inquiry = await Inquiry.create({
            property: property._id,
            buyer: req.user._id,
            seller: property.seller._id,
            message
        });
        res.status(201).json({
            success: true,
            messgae: "inquiry sent successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//seller views inquiryies

export const getSellerInquiries = async (req, res) => {
    try {

        const inquiries = await Inquiry.find({
            seller: req.user._id
        }).populate("buyer", "name email phone").
            populate("property", "title price images city").
            sort({ createdAt: -1 });

        res.json({
            success: true,
            count: inquiries.length,
            inquiries
        });

    } catch (error) {
        res.status(500).jsonn({
            success: false,
            messgae: error.message
        })
    }
}



//mark inquiries as read

export const markAsRead = async (req, res) => {
    try {
        const inquiry = await Inquiry.findById(req.params.id);
        if (!inquiry) {
            return res.status(404).json({
                success: false,
                message: "inquiry not found"
            });
        }
        inquiry.isRead = true;
        await inquiry.save();

        res.json({
            success: true,
            message: "Marked as read"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}