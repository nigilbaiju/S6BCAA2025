const mongoose=require("mongoose")

mongoose.connect("mongodb+srv://nigil:nigil123@cluster0.bstw8cv.mongodb.net/SampleDB?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{console.log("DB Connected")})
.catch(err =>console.log(err))

