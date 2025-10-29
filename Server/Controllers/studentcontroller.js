
const mysql =require ("mysql");


const con =mysql.createPool({
    connectionLimit:10,
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME
});
//HomePageView
exports.view=(req,res)=>{

    con.getConnection((err,connection)=>
{
    if(err) throw err
    // console.log("Connection Success")
    connection.query("select * from tbl_node",(err,rows)=>
    {
        connection.release();
        if(err){
            // console.log("Good");
            //   res.render("home",{rows});
             console.log("Error:"+err);
        }
         res.status(200).json({
        success: true,
        total: rows.length,
        data: rows
      });

    });
});
   
}



//Add user page show
// exports.adduser=(req,res)=>{
//  res.render("adduser");
// }
//insert save
// exports.save=(req,res)=>{
//      con.getConnection((err,connection)=>
// {
//     if(err) throw err

//     const{name,age,city}=req.body;

//     // console.log("Connection Success")
//     connection.query("INSERT INTO tbl_node ( name, age,city) VALUES (?,?,?)",[name,age,city],(err,rows)=>
//     {
//         connection.release();
//         if(!err){
//             // console.log("Good");
//               res.render("adduser",{msg:"User details added success"});
//         }
//         else{
//             console.log("Error:"+err);
//         }

//     });
// });
// }


exports.save = (req, res) => {
  con.getConnection((err, connection) => {
    if (err) throw err;

    const { name, age, city } = req.body;

    if (!name || !age || !city) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, age, and city"
      });
    }

    connection.query(
      "INSERT INTO tbl_node (name, age, city) VALUES (?, ?, ?)",
      [name, age, city],
      (err, result) => {
        connection.release();

        if (err) {
          console.error("Error:", err);
          return res.status(500).json({
            success: false,
            message: "Error inserting data"
          });
        }

        // ✅ Send REST response
        res.status(201).json({
          success: true,
          message: "User added successfully",
          insertedId: result.insertId
        });
      }
    );
  });
};

//edit user get

exports.edituser=(req,res)=>{
    con.getConnection((err,connection)=>
{
    if(err) throw err

    //get id from url
    let id =req.params.id;
    // console.log("Connection Success")
    connection.query("select * from tbl_node where Id=?",[id],(err,rows)=>
    {
        connection.release();
        if(!err){
            // console.log("Good");
              res.render("edituser",{rows});
        }
        else{
            console.log("Error:"+err);
        }

    });
});
   
}

//edit user save and show that page

exports.edit=(req,res)=>{
     con.getConnection((err,connection)=>
{
    if(err) throw err

    const{name,age,city}=req.body;
    let id =req.params.id;
    // console.log("Connection Success")
    connection.query("Update tbl_node  set name=?, age=?,city=? where Id=?",[name,age,city,id],(err,rows)=>
    {
        connection.release();
        if(!err){
            // console.log("Good");

               con.getConnection((err,connection)=>
{
    if(err) throw err
// after saved show edit pages again
    //get id from url
    let id =req.params.id;
    // console.log("Connection Success")
    connection.query("select * from tbl_node where Id=?",[id],(err,rows)=>
    {
        connection.release();
        if(!err){
            // console.log("Good");
              res.render("edituser",{rows,msg:"User details Updated success"});
              
        }
        else{
            console.log("Error:"+err);
        }

    });
});
              
        }
        else{
            console.log("Error:"+err);
        }

    });
});
}

//delete data 
exports.delete=(req,res)=>{
    con.getConnection((err,connection)=>{
if(err) throw err

//get id from url
let id=req.params.id;
connection.query("delete from tbl_node where Id=?",[id],(err,rows)=>{
connection.release();
if(!err)
{
res.redirect("/");
}
else{
    console.log(err);
}
});
    } );
   
}