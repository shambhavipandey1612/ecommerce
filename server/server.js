const pool = require("./config/db");
const express = require("express");
const app = express();
app.use(express.json());
const PORT= 5000;

pool.query("SELECT NOW()",(err,result)=>{
    if(err){
        console.error("Database connection failed:",err.message);
    } else {
        console.log("PostgresSQL connected successfully");
        console.log("Database time:",result.rows[0].now);
    }
});

app.get("/",(req,res)=>{
    res.send("welcome to our ecommerce API");
});

app.get("/api/products",(req,res)=>{
    const products =[
        { id:1, name:"Laptop",price:5000},
        {id:2,name:"Smartphone",price:25000},
        {id:3,name:"Headphones",price:3500}
    ];
    res.json(products);
});

app.get("/api/products/:id",(req,res)=>{
    const productId = req.params.id;
    res.send(`you requested product id :${productId}`);
});

app.post("/api/products",(req,res)=>{
    const newproduct = req.body;
    res.json({
        message:"Product data received successfully",
        product: newproduct
    });
});

app.put("/api/products/:id",(req,res)=>{
    const productId= req.params.id;
    const updatedata= req.body;
    res.json({
        message: "Product updated successfully",
        id:productId,
        updatedproduct: updatedata
    });
});

app.delete("/api/products/:id",(req,res)=>{
    const productId = req.params.id;
    res.json({
        message: "Product deleted successfully",
        deleteproductId : productId
    });
});

app.listen(PORT,()=>{
    console.log(`server running at port ${PORT}`);
});