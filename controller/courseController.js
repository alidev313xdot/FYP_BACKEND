// import { response } from "express";
// import uploadOnCloudinary from "../config/cloudinary.js";
// import Course from "../model/courseModel.js"
// import Lecture from "../model/lectureModel.js";


import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import uploadOnCloudinary from "../config/cloudinary.js";
import Course from "../model/courseModel.js";
import User from "../model/userModel.js";
import Lecture from "../model/lectureModel.js";
import path from "path";
import { v2 as cloudinary } from "cloudinary";



export const createCourse = async(req,res) => {
    const {title,category,description} = req.body;

    console.log(`title : ${title}`);
    console.log(`category : ${category}`);
   try {
        if(!title || !category) {
            return res.status(400).json({message : "title or category is required"})
        }
        const course = await Course.create({
            title,
            category,
            description,
            creator : req.userId
        });
        return res.status(201).json(course);

   } catch(error) {
        return res.status(500).json({message : `Create course error ${error}`});
   }
}

export const getPublishedCourses = async(req,res) => {

        try {
            const courses = await Course.find({isPublished : true}).populate("lectures");
            if(!courses) {
                return res.status(400).json({message : "No Course found"});

            }
            return res.status(200).json(courses);

        } catch (error) {
            return res.status(500).json({message : `Failed to find isPublished courses ${error}`});
        }
}

export const getCreatorCourses = async(req,res) => {
        try {
            const userId = req.userId;
            const courses = await Course.find({creator : userId});
            if(!courses) {
                 return res.status(400).json({message : "No Course found"});
            }
            return res.status(200).json(courses);
        } catch(error) {
                return res.status(500).json({message : `Failed to get Creator courses ${error}`});
        }
}

// export const editCourse = async(req,res) => {
//     console.log("Hello Edit course");
//    const {courseId} = req.params;

//     try {
//         const {title, subTitle, description, category,level,isPublished,price} = req.body;
//         console.log(title,subTitle,description,category,level,isPublished,price);
//         let thumbnail;
//         if(req.file) {
//             thumbnail = await uploadOnCloudinary(req.file.path);
//         }
//         let course = await Course.findById(courseId);
//         if(!course) {
//             return res.status(400).json({message : "Course is not found"});
//         }
//         const updateData = {title, subTitle, description, category,thumbnail,level,isPublished,price};
//         course = await Course.findByIdAndUpdate(courseId,updateData,{new : true});
//         return res.status(200).json(course);

//     } catch(error) {
//         return res.status(500).json({message : `failed to edit course ${error}`});
//     }
// }

export const getCourseById = async(req,res) => {
    console.log(req.params);

    try {
        const {courseId} = req.params;
        let course = await Course.findById(courseId);
        if(!course) {
            return res.status(400).json({message : "Course is not found"});
        }

        return res.status(200).json(course);
    } catch(error) {
        return res.status(500).json({message : `Failed to getCourseById ${error}`})
    }
}

export const removeCourse = async(req,res) => {
   
    try {
        const {courseId} = req.params;
         console.log(courseId);
        let course = await Course.findById(courseId);
        if(!course) {
            return res.status(400).json({message : "Course is not found"});
        }
        course = await Course.findByIdAndDelete(courseId,{new:true});
        return res.status(200).json({message : "Course removed"});
    } catch(error) {
        return res.status(500).json({message : `Failed to delete course ${error}`});
    }

}


// For Lecture

export const createLecture = async (req,res) => {
    try {
        const {lectureTitle} = req.body
        const {courseId} = req.params
        if(!lectureTitle || !courseId) {
            res.status(400).json({message : "lectureTitle is required"})
        }
        const lecture = await Lecture.create({lectureTitle});
        const course = await Course.findById(courseId);
        if(course) {
            course.lectures.push(lecture._id);
        }
        await course.populate("lectures");
        await course.save();
        return res.status(201).json({lecture,course});

    } catch(error) {
        return res.status(500).json({message : `Failed to create lecture ${error}`});
    }
}

export const getCourseLecture = async (req,res) => {
    try {
        const {courseId} = req.params;
        const course = await Course.findById(courseId);
        if(!course) {
            return res.status(404).json({message : "Course is not found"});
        }
        await course.populate("lectures");
        await course.save();
        return res.status(200).json(course);

    } catch(error) {
        return res.status(500).json({message : `Failed to get course Lecture ${error}`})
    }

}

export const editLecture = async(req,res) => {
    try {
        const {lectureId} = req.params;
        const {isPreviewFree, lectureTitle} = req.body;
        const lecture = await Lecture.findById(lectureId);
        if(!lecture) {
            return res.status(404).json({message : "Lecture is not found"});
        }
        let videoUrl
        if(req.file) {
            videoUrl = await uploadOnCloudinary(req.file.path)
            lecture.videoUrl = videoUrl.secure_url;
        }
        if(lectureTitle) {
            lecture.lectureTitle = lectureTitle
        }
        lecture.isPreviewFree = isPreviewFree
        await lecture.save();

        return res.status(200).json(lecture);
    } catch(error) {
        return res.status(500).json({message : `Failed to edit Lecture ${error}`})
    }
}

export const removeLecture = async(req,res) => {
    try {
        const {lectureId} = req.params;
        const lecture = await Lecture.findByIdAndDelete(lectureId);
        if(!lecture) {
            return res.status(404).json({message : "Lecture is not found"});
        }
        await Course.updateOne(
            {lectures : lectureId},
            {$pull:{lectures : lectureId}}
        )
        return res.status(200).json({message : "Lecture Removed"});
    } catch(error) {
         return res.status(500).json({message : `Failed to remove Lecture ${error}`})
    }
}






// export const createCourse = async (req, res) => {
//   try {
//     const { title, category, description } = req.body;

//     if (!title || !category) {
//       return res.status(400).json({ message: "Title and category are required" });
//     }

//     const course = await Course.create({
//       title,
//       category,
//       description,
//       creator: req.userId
//     });

//     return res.status(201).json(course);

//   } catch (error) {
//     return res.status(500).json({ message: `Create course error ${error}` });
//   }
// };


//Real Edit Course
// export const editCourse = async (req, res) => {
//   try {
//     const { courseId } = req.params;
//     const { title, subTitle, description, category, level, isPublished, price } = req.body;

//     let thumbnail;
//     let studyMaterialPath;

//     if (req.files?.thumbnail) {
//       thumbnail = await uploadOnCloudinary(req.files.thumbnail[0].path);
//       console.log(thumbnail);
//     }


//     console.log(req.files?.studyMaterial != null)

//     if (req.files?.studyMaterial) {
//         const studyMaterialCloud = await uploadOnCloudinary(req.files.studyMaterial[0].path);
//         console.log(studyMaterialCloud);

//       studyMaterialPath = req.files.studyMaterial[0].path;

      

        
//       // 🔥 Send PDF to FastAPI RAG
//       const formData = new FormData();
//       formData.append("courseId", courseId);
//       const absolutePath = path.resolve(studyMaterialPath);
//         formData.append("pdfPaths", absolutePath);
//     //   formData.append("pdfPaths", studyMaterialPath);

//       const result = await axios.post(
//         "http://127.0.0.1:8080/update_course",
//         formData,
//         { headers: formData.getHeaders() }
//       );
//       console.log("Hello Rag");
//       console.log(result.data);
//     }

//     const updated = await Course.findByIdAndUpdate(
//       courseId,
//       {
//         title,
//         subTitle,
//         description,
//         category,
//         level,
//         isPublished,
//         price,
//         thumbnail
//       },
//       { new: true }
//     );

//     return res.status(200).json(updated);

//   } catch (error) {
//     return res.status(500).json({ message: `Failed to edit course ${error}` });
//   }
// };

//Most Recent editCourse
// export const editCourse = async (req, res) => {
//   try {
//     const { courseId } = req.params;
//     const { title, subTitle, description, category, level, isPublished, price } = req.body;

//     let thumbnail;
//     let studyMaterialPath;

//     const folderPath = `LMS_ASSETS/Courses/${courseId}`;

//     // Upload Thumbnail
//     if (req.files?.thumbnail) {
//       thumbnail = await uploadOnCloudinary(
//         req.files.thumbnail[0].path,
//         folderPath
//       );
//     }

//     // Upload Study Material
//     if (req.files?.studyMaterial) {
//       const studyMaterialCloud = await uploadOnCloudinary(
//         req.files.studyMaterial[0].path,
//         folderPath
//       );

//       studyMaterialPath = req.files.studyMaterial[0].path;

//       // Send PDF to RAG service
//       const formData = new FormData();
//       formData.append("courseId", courseId);

//       const absolutePath = path.resolve(studyMaterialPath);
//       formData.append("pdfPaths", absolutePath);

//       const result = await axios.post(
//         "http://127.0.0.1:8080/update_course",
//         formData,
//         { headers: formData.getHeaders() }
//       );

//       console.log("RAG response:", result.data);
//     }

//     const updated = await Course.findByIdAndUpdate(
//       courseId,
//       {
//         title,
//         subTitle,
//         description,
//         category,
//         level,
//         isPublished,
//         price,
//         ...(thumbnail && { thumbnail })
//       },
//       { new: true }
//     );

//     return res.status(200).json(updated);

//   } catch (error) {
//     return res.status(500).json({
//       message: `Failed to edit course ${error}`
//     });
//   }
// };

//Multiple pdfs
// export const editCourse = async (req,res)=>{
    
//     console.log(req.files);
//     try{

//     const {courseId}=req.params
//     const {title,subTitle,description,category,level,isPublished,price}=req.body

//     const course = await Course.findById(courseId)

//     if(!course){
//         return res.status(404).json({message:"Course not found"})
//     }

//     const folderPath=`LMS_ASSETS/Courses/${courseId}`

//     if(req.files?.thumbnail){

//     const thumbnail = await uploadOnCloudinary(
//     req.files.thumbnail[0].path,
//     folderPath
//     )

//     course.thumbnail = thumbnail.secure_url;
//     }

//     if(req.files?.studyMaterial){

//         for(const file of req.files.studyMaterial){


//             const uploadResult = await uploadOnCloudinary(
//             file.path,
//             folderPath
//             )

//             const formData=new FormData()

//             formData.append("courseId",courseId)

//             // const absolutePath=path.resolve(file.path)

//             formData.append("pdfPaths",uploadResult.secure_url);

//             await axios.post(
//             "http://127.0.0.1:8080/update_course",
//             formData,
//             {headers:formData.getHeaders()}
//             )


            

//             course.studyMaterials.push({
//             url:uploadResult.secure_url,
//             public_id:uploadResult.public_id,
//             fileName:file.originalname
//             })

            

//         }
//         course.embeddingStatus = "processing";

//     }

//     course.title=title
//     course.subTitle=subTitle
//     course.description=description
//     course.category=category
//     course.level=level
//     course.isPublished=isPublished
//     course.price=price

//     await course.save()

//     return res.status(200).json(course)

//     }catch(error){

//         return res.status(500).json({
//         message:`Failed to edit course ${error}`
//     })

//     }
// }


export const editCourse = async (req, res) => {

    console.log(req.files);

    try {

        const { courseId } = req.params;
        const { title, subTitle, description, category, level, isPublished, price } = req.body;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        const folderPath = `LMS_ASSETS/Courses/${courseId}`;

        // ---------- Thumbnail Upload ----------
        if (req.files?.thumbnail) {

            const thumbnail = await uploadOnCloudinary(
                req.files.thumbnail[0].path,
                folderPath
            );

            course.thumbnail = thumbnail.secure_url;
        }


        // ---------- Study Material Upload (Single PDF) ----------
        if (req.files?.studyMaterial) {

            const file = req.files.studyMaterial[0];

            const uploadResult = await uploadOnCloudinary(
                file.path,
                folderPath
            );

            // Send to FastAPI for RAG ingestion
            const formData = new FormData();

            formData.append("courseId", courseId);
            formData.append("pdfPaths", uploadResult.secure_url);
            formData.append("public_id", uploadResult.public_id);

            await axios.post(
                "http://127.0.0.1:8080/update_course",
                formData,
                { headers: formData.getHeaders() }
            );

            course.studyMaterials.push({
                url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
                fileName: file.originalname
            });

            course.embeddingStatus = "processing";
        }


        // ---------- Update Course Fields ----------
        course.title = title;
        course.subTitle = subTitle;
        course.description = description;
        course.category = category;
        course.level = level;
        course.isPublished = isPublished;
        course.price = price;

        await course.save();

        return res.status(200).json(course);

    } catch (error) {

        return res.status(500).json({
            message: `Failed to edit course ${error}`
        });

    }
};






export const deleteStudyMaterial = async(req,res)=>{

        try{

            const {courseId}=req.params
            const {public_id}=req.body
            // const {fileName}=req.body

            // console.log(fileName);


                       //Deleting Embeddings
            await axios.delete("http://127.0.0.1:8080/delete_pdf_embedding",{
    params: {
        courseId: courseId,
        public_id: public_id
    }
})



            await cloudinary.uploader.destroy(public_id,{
            resource_type:"raw"
            })

            await Course.findByIdAndUpdate(
            courseId,
            {
            $pull:{
            studyMaterials:{public_id}
            }
            }
            )

 

            return res.status(200).json({
            message:"Material deleted"
            })

        }catch(error){

            console.log("DELETE MATERIAL ERROR:", error);
            return res.status(500).json({
            message:error.message
        })

        }

}









/* ================= AI ASK ================= */

export const askAI = async (req, res) => {

    console.log("Hello AI");


  try {
    const { courseId, question } = req.body;

    const course = await Course.findById(courseId);

    if(course.embeddingStatus == "processing") {
        return res.status(200).json({ status : "processing", message: "Plz wait our agent is processing the instructor document" });
    }

    const response = await axios.post("http://127.0.0.1:8080/ask", {
      courseId,
      question
    });

    return res.status(200).json(response.data);

  } catch (error) {
    return res.status(500).json({ message: "AI service failed" });
  }
};

/* ================= LECTURE ================= */

// export const createLecture = async (req, res) => {
//   try {
//     const { lectureTitle } = req.body;
//     const { courseId } = req.params;

//     if (!lectureTitle) {
//       return res.status(400).json({ message: "Lecture title required" });
//     }

//     const lecture = await Lecture.create({ lectureTitle });

//     await Course.findByIdAndUpdate(courseId, {
//       $push: { lectures: lecture._id }
//     });

//     return res.status(201).json(lecture);

//   } catch (error) {
//     return res.status(500).json({ message: `Failed to create lecture ${error}` });
//   }
// };

export const getCreatorById = async(req,res) => {
    try {
        const {userId} = req.body;
        const user = await User.findById(userId).select("-password");
        if(!user) {
            return res.status(400).json({message : "User not found"});
        }
        return res.status(200).json(user);

    } catch(error) {
        return res.status(500).json({message : `Failed to get creator ${error}`})
    }
}

export const embeddingComplete = async (req, res) => {
  try {

    const { courseId } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.embeddingStatus = "ready";

    await course.save();

    return res.status(200).json({
      message: "Embeddings completed",
      courseId
    });

  } catch (error) {

    return res.status(500).json({
      message: "Failed to update embedding status",
      error: error.message
    });

  }
};



