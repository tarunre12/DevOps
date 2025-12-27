const express=required('express');
const fs=require('fs');
const app=express();

app.use(express.json());

app.get('/cse/home',(req,res)=>{
    res.send('welcome to cse CSE DevOps World');
});

app.post('/cse/newstudent',(req,res)=>{

});
const port=3000;
app.listen(port,()=>{
    console.log('server running on port ${port}');
})