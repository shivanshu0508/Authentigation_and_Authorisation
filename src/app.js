const express=require('express');
const authRoutes=require("./routes/Auth.routes")
const postRoutes=require('./routes/posts.routes');
const cookieParser=require('cookie-parser');
const app=express();
app.use(express.json());
app.use(cookieParser())

 app.use('/api/posts',postRoutes);
app.use('/api/auth',authRoutes);


module.exports=app;