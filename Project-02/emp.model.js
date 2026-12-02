const mongoose  = require('mongoose')

const empSchema= mongoose.Schema({

    name:{
        type: String
    },
    email:{
        type: String
    },
    age:{
        type:Number
    }

})

const Employee = mongoose.model()

