import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../model/userModel.js";

import Stripe from "stripe";
import Purchase from "../model/PurchaseModel.js";
import Course from "../model/courseModel.js";



export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (e) {
    return res.status(500).json({ message: `Get current user error ${e}` });
  }
};

export const updateProfile = async(req,res) => {

        console.log(`Update profile request : ${req}`);

        const folderPath = "LMS_ASSETS/Users";
        
        try {
          
          const userId = req.userId;
          const {description,name} = req.body;
          let photoUrl;
          if(req.file) {
            photoUrl = await uploadOnCloudinary(req.file.path,folderPath);
          }
          const user = await User.findByIdAndUpdate(userId,{name,description,photoUrl});

          if(!user) {
            return res.status(404).json({message : "User not found"})
          }
          await user.save();
          return res.status(200).json(user);
        } catch (error) {
          return res.status(500).json({message : `updateProfile error ${error}`})
        }
}

// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { description, name } = req.body;

//     // first get existing user
//     const existingUser = await User.findById(userId);

//     if (!existingUser) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     let photoUrl = existingUser.photoUrl; // keep old photo

//     if (req.file) {
//       const uploaded = await uploadOnCloudinary(req.file.path);
//       photoUrl = uploaded;
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//       userId,
//       { name, description, photoUrl },
//       { new: true }
//     ).select("-password");

//     return res.status(200).json(updatedUser);

//   } catch (error) {
//     return res.status(500).json({ message: `updateProfile error ${error}` });
//   }
// };

export const purchaseCourse = async (req, res) => {
  console.log("Hello");
  try {
    const { courseId, userId } = req.body;
    const { origin } = req.headers;
    const userData = await User.findById(userId);
    const courseData = await Course.findById(courseId);
    console.log(`User id ${userId} : Course Id : ${courseId}`);


    if (!userData || !courseData) {
      return res.json({
        success: false,
        message: "Data Not Found",
      });
    }

    const purchaseData = {
      courseId: courseData._id,
      userId,
      amount: courseData.price * 100,
    };
    const newPurchase = await Purchase.create(purchaseData);

    const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);

    const currency = process.env.CURRENCY.toLowerCase();

    // Creating line items for Stripe
    const line_items = [
      {
        price_data: {
          currency,
          product_data: {
            name: courseData.title,
          },
          unit_amount: Math.floor(newPurchase.amount), // Convert to cents
        },
        quantity: 1,
      },
    ];

    const session = await stripeInstance.checkout.sessions.create({
      success_url: `${origin}/loading/my-enrolments`,
      cancel_url: `${origin}/`,
      line_items: line_items,
      mode: "payment",
      metadata: {
        purchaseId: newPurchase._id.toString(), // Changed from "purchaseld" to "purchaseId"
      },
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (e) {
      res.json({
      success: false,
      message : e.message,
    });
  }
};

