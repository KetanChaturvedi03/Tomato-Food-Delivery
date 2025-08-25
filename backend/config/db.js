import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://chaturvediketan047:fooddel@cluster0.i542zlz.mongodb.net/Food_Delivery_Copy').then(()=>console.log("DB Connected"))
}