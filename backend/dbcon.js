
const mongoose = require('mongoose')
const URI = 'mongodb://localhost:27017/allenhouse25_db'


mongoose.connect(URI).then(() =>{
    console.log("database connected succesfully...");
    
}).catch((err) =>{
    console.log("error occured..");
    
})

module.exports = mongoose