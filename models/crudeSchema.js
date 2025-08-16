
// import mongoose from "mongoose";


//  const studentSchema = new mongoose.Schema({
 
//   name :{

//     type:String,
//     required:true
//   },
//   age :{
//     type :Number,
//     required:true
//   },

//   city :{
//     type:String,
//     required :true

//   },

//   fees : {
//     type : mongoose.Decimal123,
//     required:true,
//     validate : (value) => value >= 1000.5
//   }



//  })


// //  modal
// const studentModale = mongoose.model('student', studentSchema);

// export default studentModale











import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  fees: {
    type: mongoose.Decimal128,   // ✅ use Decimal128 or Number
    required: true,
    validate: (value) => value >= 1000.5
  }
});

// model
const studentModale = mongoose.model("Student", studentSchema);

export default studentModale;
