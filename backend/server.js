require("dotenv").config()
const app=require('./src/app.js')
const connectDB=require("./src/db/db.js");

const PORT=3000;
connectDB()

app.listen(PORT,()=>{
    console.log(`server is runing on port ${PORT}`);
})