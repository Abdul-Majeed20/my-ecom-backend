import express from 'express'
import productRoutes from "./routes/productRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import { connectDB } from './config/dbConfig.js';

const app = express()
const PORT = 3000;


app.use(express.json());

connectDB()

app.use("/auth", authRoutes);
app.use("/products", productRoutes);

app.listen(PORT , () => {
  console.log(`Server is running on PORT ${PORT}`)
})
    