const express = require('express')
const cors = require('cors')
const formidable = require('express-formidable')
const db = require('./dbcon')
const adminmodal = require('./models/adminmodel')
const jwt =  require("jsonwebtoken");
const dotenv = require('dotenv')
const {verifyToken, SECRET_KEY } = require('./middleware/auth')
const session = require('express-session')
const {Isuservalid, hasrole} = require('./middleware/auth')
const app = express()
const HOST = 'localhost'
const PORT = process.env.PORT || 8020
app.use(formidable())
app.set("view engine", "ejs")

app.use(cors())

app.use(express.static('./public'))

app.use(session({secret:'mySecretKey', resave:false, saveUninitialized:false, cookie:{maxAge:1000*60*60, secure:false}}))

const userroutes = require('./routes/userroutes')
// localhost:8020/user
app.use('/user',userroutes)

const adminroutes = require('./routes/adminroutes')
const adminmodel = require('./models/adminmodel')
const { name } = require('ejs')
// app.use('/admin', Isuservalid,hasrole('admin'),adminroutes)
app.use('/admin', verifyToken,adminroutes)

app.get('/login',(req,res)=> {
    res.render('login',{msg:null})
})

app.post('/login', async (req,res)=> {
    console.log(req.fields);

   const user =  await adminmodel.findOne ({emailid:req.fields.mailId})
   console.log(user);
   
if(user) {
        if(user.password === req.fields.pwd) {
            const token = jwt.sign(
                {id:user._id , email: user.emailid},
                SECRET_KEY,
                {expiresIn:"1h"}
            );
            res.json({success: true, message:"",user,token})
           // req.session.logindata = {uid:user._id,  name: user.username,role:user.hasrole}
                //res.redirect(user.hasrole === 'admin'?'/admin' : '/user')
        }

   else{
        res.render('login',{  msg:'password incorrect... '})
   }
}
   else{
    res.render('login',{  msg:'invalid user id'})
   }

    // res.render('login',{ msg: null} )
    
    
    
})
app.get('/logout', async (req,res)=> {
res.session.destroy((err)=>{
    res.redirect('/login')
})
})
// local host : 8020
app.get('/',(req,res) => {
    // res.send(" my first expres  server")
   let name ='yuvraj'
    res.render('defaultpage',{name})
})


// localhost /home
app.get('/home',(req,res) =>
{
    res.send("welcome to homepage")
})

app.post('/formdata',(req,res) => {
    res.send("form data submitted.....")
})


// localhost / about


app.listen(PORT ,HOST,(err) => {
    if (err)
        console.log(err);
    else
        console.log(`server is running at http://${HOST}:${PORT}`);
        
        
})