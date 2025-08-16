
import studentModale from "../models/crudeSchema.js";


const getAllrecod =  async(req,res)=>{

    try{

        const data = await studentModale.find({})
        res.send(data)

    } catch(error){
        console.log(error.message)

    }
   
};


//  creat reaterecod

const createNewRecod =  async(req,res)=>{

try{

    const {name, age, city, fees} = req.body

      const data =    await studentModale({
        name : name,
        age:age,
        city: city,
        fees:fees

    });
    if(data){
        await  data.save();

        console.log("new recode created")
    }
    res.send(data)
}
catch( error){
    console.log(error.message)

}
  
}


const readRecodById = async(req,res)=>{

   try{
  const resulte = await studentModale.findById(req.params.id)

  res.send(resulte)

   } catch(error){

    console.log(error.message)

   }
}


//  update record
const updateRecordId =  async(req,res)=>{
    try{
       const result =  await studentModale.findByIdAndUpdate(req.params.id, req.body)

       res.send(result)


    } catch (error){
        console.log(error.message)

    }
}

//  delete function

const deleteRecordId =  async(req,res)=>{
    try {
       const result1=  await studentModale.findByIdAndDelete(req.params.id)

       res.send(result1)

    } 
    
    catch(error){
        console.log(error.message)
        
    }
    
}


export {getAllrecod, createNewRecod, readRecodById, updateRecordId,deleteRecordId}