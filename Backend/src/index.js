import express from 'express';
import router from './routes/review.routes.js'
import cors from 'cors';
import dotenv from 'dotenv';
// import session from 'express-session';
import cookieParser from 'cookie-parser';



const app = express();
const PORT =  process.env.PORT || 3000 ;
dotenv.config();

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true,
}));
app.use(cookieParser());

// app.use(session({
//     secret: "mySecretKey",
//     resave: false,
//     saveUninitialized: false 
// }));

app.use(express.json());



app.use("/api/reviews" , router  );

app.get("/greet" , (req , res) => {
    res.send("Greet Review System");

})

app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT }`);
})