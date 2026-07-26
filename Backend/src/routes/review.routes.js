import { Router } from "express";
import { addReviews , getReviews } from '../controller/reviews.controllers.js';
import sessionCheck from "../utils/Session.js";


const router = Router();

router.post("/" , sessionCheck , addReviews);
router.get("/" , getReviews);


export default router;