import express from "express";

import {getReview,postReview} from '../controllers/review.js'

const router = express.Router();

router.get("/:productId",getReview);

router.post('/:productId',postReview);

export default router;