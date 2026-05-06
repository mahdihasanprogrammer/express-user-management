const express = require('express');
const cors = require('cors');
const app = express();

// / Adds headers: Access-Control-Allow-Origin: *;
app.use(cors())
app.use(express.json())


const port = process.env.PORT || 8000;

app.get('/' , (req,res)=>{
    res.send('this is homepage for ever')
})

app.get('/about', (req,res)=>{
    res.send('i am MERN stack developer')
})

app.get('/users', (req,res) =>{
    res.send('this is user page for ever , now mahdi hasna')
})

app.get('/profile', (req,res) =>{
    res.send({name:"Mahdi Hasan", age:25})
})

const products = [
    {id:1 , name: "IPHONE 17 PRO MAX", price: 1500000},
    {id:2 , name: 'Honor 200 Global', price: 28000},
    {id:3 , name: 'Readme note 11', price: 12000}
]
app.get('/products', (req, res)=>{
    res.send(products)
  
})

app.post('/products', (req, res)=>{
    console.log('post is working',req.body)
      const newProduct = req.body;
    newProduct.id = products.length +1;
    products.push(newProduct)
    
    res.send({success:true ,data: newProduct,message:'post method is working'})
})

app.listen(port, ()=>{
    console.log(`server is running port ${port}`)
})