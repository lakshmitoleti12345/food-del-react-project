import mongoose from "mongoose";

 export const connectDB=async ()=>{
    await mongoose.connect('mongodb+srv://lakshmitoleti12345:SATYALAKSHMI@cluster0.1hqvtde.mongodb.net/food-del').then(()=>console.log("DB Connected"));

} 