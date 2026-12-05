const express= require("express");
const app=express();
const port=process.env.PORT || 5000;
app.use(express.static("frontend1"));
app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port);
});