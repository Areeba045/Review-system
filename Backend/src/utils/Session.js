import session from 'express-session'


const sessionCheck = (req , res , next ) => {
        if(req.session.reviewGiven){
        return res.status(400).json({
            message : "you have already send reviwed"
        })
    }


    next();
}

export default sessionCheck;