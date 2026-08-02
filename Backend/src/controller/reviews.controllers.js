import { reviews } from "../db/index.js";
import { sessions } from '../sessionStore.js';
import crypto from 'crypto' ;


export const addReviews = (req, res) => {
  try {
    // console.log("session", req.session);
    
    // if(req.session.reviewGiven){
    //     res.status(400).json({
    //         message : "you have already send reviwed"
    //     })
    //     return ;
    // }

    function createSession(id){
      sessions[id] = {
        reviewGiven : false ,
        createdAt : Date.now()
      }
    }

    const { name, rating, message } = req.body;
    const currentTime = Date.now();
    const fiveMinutes = 5 * 60 * 1000 ;

    let sessionId = req.cookie.sessionId ;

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

    if(!sessionId){

      sessionId = crypto.randomUUID();

      createSession(sessionId);

      req.cookie("sessionId" ,sessionId , {
        httpOnly : true
      }) 
    }

    if(!sessions[sessionId]){
      createSession(sessionId);
    }

    const differnce = currentTime - sessions[sessionId].createdAt;

    if(differnce >fiveMinutes){
      createSession(sessionId);
    }

    if(sessions[sessionId].reviewGiven){
      return res.status(400).json({
        message : "Already Reviews" ,
      })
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
