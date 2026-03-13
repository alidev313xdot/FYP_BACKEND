// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs"

// const uploadOnCloudinary = async (filePath) => {
//   cloudinary.config({
//     cloud_name: process.env.ClOUDINARY_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET,
//   });

//   try {
//     if(!filePath) {
//       return null;
//     }
//     const uploadResult = await cloudinary.uploader.upload(filePath,{resource_type : 'auto'});
//     fs.unlinkSync(filePath);
//     return uploadResult.secure_url;
//   } catch (error) {
//     fs.unlinkSync(filePath);
//     console.log(error);
//   }
// };


import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.ClOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (filePath, folder, publicId = null) => {
  try {
    if (!filePath) return null;

    const options = {
      resource_type: "auto",
      folder: folder,
    };

    if (publicId) {
      options.public_id = publicId;
    }

    const uploadResult = await cloudinary.uploader.upload(filePath, options);

    fs.unlinkSync(filePath);

    return uploadResult;
  } catch (error) {
    if (filePath) fs.unlinkSync(filePath);
    console.log(error);
    return null;
  }
};

export default uploadOnCloudinary;