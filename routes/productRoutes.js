import express from 'express'
const router = express.Router()
import {grettings , addProduct , getProduct , updateProduct,
  deleteProduct,} from "../controllers/productController.js"

router.get("/",grettings)
router.post("/addProduct" , addProduct)
router.get("/product/:id" , getProduct)
router.put("/updateProduct/:id", updateProduct);
router.delete("/deleteProduct/:id", deleteProduct);

export default router