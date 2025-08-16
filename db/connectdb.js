 import mongoose from "mongoose";

 const connectDB = async (DATABASE_URL)=>{

try{
    const DB_OPTION = {
        dbName : 'crud',
    }
   const data=  await mongoose.connect(DATABASE_URL,DB_OPTION);
   if(data){
    console.log('connection Succssfull')
   }else{
    console.log('connection failed')
   }
    
} catch(error){
    console.log(error.message)
}

 }

 export default connectDB