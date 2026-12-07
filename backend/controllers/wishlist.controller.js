import Wishlist from "../models/wishlist.model.js";


//to add property to wishlist

export const addWishlist = async (req, res) => {
    try {
        const propertyId = req.params.propertyId;

        const existing = Wishlist.findOne({
            user: req.user._id,
            property: propertyId
        });

        if (existing) {
            res.status(200).json({
                success: true,
                message: "Already in wishlist"
            })
        }

        await Wishlist.create({
            user: req.user._id,
            property: propertyId
        });

        res.status(201), json({
            success: true,
            messgae: "Added to wishlist"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


//get property in wishlist

export const getWishlist = async (req, res) => {
    try {
        const data = await Wishlist.find({
            user: req.user._id,
        }).populate("property");

        res.status(200).json(data);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}



//to remove property from wishlist

export const removeWishlist = async (req, res) => {
    try {
         const { propertyId } = req.params;

        const wishlist = await Wishlist.findOneAndDelete({
            user: req.user._id,
            property: propertyId
        });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Property not found in wishlist"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Property removed from wishlist"
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}