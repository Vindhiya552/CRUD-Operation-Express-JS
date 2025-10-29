//create variable for express
const express = require("express");
const router=express.Router();

const studentcontroller =require("../Controllers/studentcontroller");
//view all record
router.get('/getuser',studentcontroller.view);

//add new record
router.get('/adduser',studentcontroller.adduser);
router.post('/createuser',studentcontroller.save);
 

//Update record
router.get("/edituser/:id",studentcontroller.edituser);
router.post("/edituser/:id",studentcontroller.edit);

 
//Delete record
router.get("/deleteuser/:id",studentcontroller.delete);


//  router.get('',(req,res)=>{
//      res.render("home");
// });

module.exports=router;