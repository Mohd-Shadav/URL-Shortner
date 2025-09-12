const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const urlSchema = require('./models/urls');
const mongoose = require('mongoose');



app.use(cors({

origin: "https://shadavs-url-shortner.netlify.app/"
}
));
// ✅ Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB Atlas"))
.catch(err => console.error("❌ MongoDB connection error:", err));




app.get('/',(req,res)=>{
    res.send("Welcome to URL Shortner")
})

app.post('/shorten',express.text(),async(req,res)=>{

    console.log('hello',req.body)

    if(req.body.length>0){
        let checkURL = await urlSchema.findOne({originalURL:req.body})

        if(checkURL){

            return res.send('Already Shortened URL exists: ' + checkURL.shortURL)


        }else{

            

            
            let shortid = Math.random().toString(36).substring(2,7)

            let shortURL = `https://shadavs-url.onrender.com/${shortid}`;

            await urlSchema.create({
                originalURL:req.body,
                shortURL:shortURL
            })

            res.send(shortURL)



        }
    }
   

})


app.get('/:shortid',async (req,res)=>{
 

   let {shortid} = req.params;

   console.log(shortid)

   let urlData =await urlSchema.findOne({shortURL:`https://shadavs-url.onrender.com/${shortid}`})

   console.log(urlData)

   if(!urlData){
    return res.status(404).send('URL not Found');
   }

   res.redirect(urlData.originalURL)


 

})

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}`);
})