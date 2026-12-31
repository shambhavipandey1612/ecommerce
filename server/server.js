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

app.get("/api/products",async(req,res)=>{
    try {
        const result = await pool.query("SELECT * FROM products");
        res.json(result.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Error fetching products"
        });
    }
});

app.get("/api/products/:id", async(req,res)=>{
    try{
        const productId = req.params.id;
        if(isNaN(productId) || Number(productId)<=0){
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }
        const result = await pool.query("SELECT * FROM products WHERE product_id= $1",
            [productId]);
        if(result.rows.length === 0){
            return res.status(404).json({
                message: "Product not found"
            });
        }
        res.json(result.rows[0]);
    }catch( error){
        console.error(error.message);
        res.status(500).json({
            message:"Error fetching product"
        });
    }
});

app.post("/api/products", async (req,res)=>{
   try {
    const {
        category_id,name,description,price_paise,stock_quantity,sku
    } = req.body;
    if(!category_id|| !name|| !description|| !price_paise|| !stock_quantity|| !sku){
        return res.status(400).json({
            message:"Please provide all required product fields"
        });
    }
    const result= await pool.query(
        `INSERT INTO products (category_id,name,description,price_paise,stock_quantity,sku)
        VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,[category_id,name,description,price_paise,
            stock_quantity,sku]
    );
    res.status(201).json({
        message: "Product created successfully",
        product: result.rows[0]
    });
   } catch (error){
    console.error(error.message);
    res.status(500).json({
        message:"Error creating product"
    });
   }   
});

app.put("/api/products/:id", async (req,res)=>{
    try {
      const productId= req.params.id;
   const { name,description,price_paise,stock_quantity}= req.body;
    if(isNaN(productId) || Number(productId)<=0){
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }
        if(!name || price_paise== null || stock_quantity == null){
            return res.status(400).json({
                message:"Name,price and stock are required"
            });
        }
        const result= await pool.query(
        `UPDATE products SET name=$1,description=$2,price_paise=$3,stock_quantity=$4,
        updated_at = CURRENT_TIMESTAMP WHERE product_id=$5 RETURNING *`,[name,description,
            price_paise,stock_quantity,productId]
    );
    if( result.rows.length === 0){
        return res.status(404).json({
            message:"Product not found"
        });
    }
    res.json({
        message:"Product updated successfully",
        product: result.rows[0]
    });
     } catch(error) {
        console.error(error.message);
        res.status(500).json({
            message: "Error updating product"
        });
     } 
   
});

app.delete("/api/products/:id", async(req,res)=>{
    try{
    const productId = req.params.id;
    if(isNaN(productId) || Number(productId)<=0){
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }
        const result= await pool.query(
            "DELETE FROM products WHERE product_id= $1 RETURNING *",
            [productId]);
                if( result.rows.length === 0){
        return res.status(404).json({
            message:"Product not found"
        });
    }
    res.json({
        message:"Product deleted successfully",
        product: result.rows[0]
    });
    }catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Error deleting product"
        });
    }
    
});

app.listen(PORT,()=>{
    console.log(`server running at port ${PORT}`);
});