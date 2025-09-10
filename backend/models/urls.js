const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL);

const urlSchema = new mongoose.Schema({
    originalURL : String,
    shortURL : String,
    createdAt:{
        type:Date,
        default: Date.now
    }
})

module.exports = mongoose.model('URL',urlSchema)