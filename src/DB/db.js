const mongoose = require('mongoose')

function connectdb(){
    mongoose.connect(process.env.MONGODB_URL).then(()=>{
        console.log("the server is connected to the database.....");
    }).catch((err)=>{
        console.error(err);
    })

}

module.exports = connectdb