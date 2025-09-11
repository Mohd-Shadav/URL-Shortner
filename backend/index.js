const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const urlSchema = require('./models/urls');



app.use(cors());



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

            let urlOBJ = new URL(req.body)

            let domain = urlOBJ.origin
            let shortid = Math.random().toString(36).substring(2,7)

            let shortURL = `http://localhost:3000/${shortid}`;

            await urlSchema.create({
                originalURL:req.body,
                shortURL:shortURL
            })

            res.send(shortURL)



        }
    }
    // res.send(req.body)

})


app.get('/:shortid',async (req,res)=>{
 

   let {shortid} = req.params;

   console.log(shortid)

   let urlData =await urlSchema.findOne({shortURL:`http://localhost:3000/${shortid}`})

   console.log(urlData)

   if(!urlData){
    return res.status(404).send('URL not Found');
   }

   res.redirect(urlData.originalURL)


 

})






app.listen(process.env.PORT_NUMBER,()=>{
    console.log(`Server started on port ${process.env.PORT_NUMBER}`);
})