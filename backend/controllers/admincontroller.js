const adminmodel = require('../models/adminmodel')
const path = require('path')
const fs = require('fs')
const admindefault = function(req,res){
    res.render('adminviews/default')

}
const adminhome = function(req,res){

        let userdata = [
            { uid:1001, unm:'yuvraj',gender:'male'},
            { uid:1002 , unm:'divyansh',gender:'trans'},
            { uid:1003 , unm:'akshat',gender:'transmale'},
            { uid:1004 , unm:'gaurav',gender:'male'},
        ]

        let isvalid = true



    res.render('adminviews/home',{isvalid,userdata})

}

const adduser = async function(req,res) {
if(req.method === 'POST'){
    // const {unm,pwd,mailid} = (req.fields);
    const file  = req.files.profilepic;
    let filepath = "";
    if (file)
    {
        const uploadpath = path.join(__dirname,"../public","uploads");
        if (!fs.existsSync(uploadpath))
        {
            fs.mkdirSync(uploadpath);
        }

        const newfilename = Date.now() +"_" + file.name;
        const fullfilepath = path.join(uploadpath, newfilename);
        // fs.renameSync(file.path, fullfilepath);
        fs.copyFileSync(file.path,fullfilepath)
         fs.unlinkSync(file.path); // delete the temporary uploaded file to save disk space
        filepath = "/uploads/" +newfilename;

    }
    // console.log(req.fields);

   const user = new adminmodel({
    username : req.fields.unm,
    password : req.fields.pwd,
    emailid : req.fields.mailid,
    profilepic : filepath

   })
  let newuser = await user.save();
  if(!newuser){
    res.json({msg:"User added"})
   } else
        res.json( {msg :"user added successfully", newuser})
        
    
}


}
const showusers = async function(req,res)
{
    const userdata = await adminmodel.find()
    res.json({userdata})

    // res.render('adminviews/showusers',{userdata})
}
const edituser = async function(req,res) 
{
    if(req.method === 'PATCH'){
      const user =  await adminmodel.findByIdAndUpdate(req.params.uid,{ username:req.fields.unm, password:req.fields.pwd, emailid:req.fields.emailid},{new:true})
          res.json({user, msg:'record updated...'})

    }
    else{
    let id = req.params.uid
    console.log(id);
    const user = await adminmodel.findById(id)
    console.log(user);
    
    
    
    res.json({user, msg:null})
    }
}
const deleteuser = async function(req,res){
await adminmodel.findByIdAndDelete(req.params.uid)
res.json({success: true, msg:"record deleted succefully"})
}

module.exports = { admindefault, adminhome, adduser, showusers , edituser , deleteuser}