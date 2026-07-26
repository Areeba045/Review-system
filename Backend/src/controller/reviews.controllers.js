import { reviews } from "../db/index.js";

export const addReviews = (req, res) => {
  try {
    console.log("session", req.session);
    
    // if(req.session.reviewGiven){
    //     res.status(400).json({
    //         message : "you have already send reviwed"
    //     })
    //     return ;
    // }

    const { name, rating, message } = req.body;

    if (!rating === 0) {
      res.status(400).json({
        message: "Rating is necessary",
      });
    }

    if (!message || message.length < 5 || message.length > 100) {
      res.status(400).json({
        message: "Review must be 5 to 100 characters",
      });
      return ;
    }

    const user = {
      name ,
      rating ,
      message,
    };

    reviews.push(user);
    req.session.reviewGiven = true;
    res.status(200).json({
      message: "Review was saved successfully!",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};




export const getReviews = (req ,res ) => {
  try {
    res.status(200).json({
      message: "Reviews get retrived successfully",
      data: reviews,
      length: reviews.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
