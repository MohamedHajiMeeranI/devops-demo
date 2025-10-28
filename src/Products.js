import React, { useState, useEffect } from "react";
const Products = () => {
const [products, setProducts] = useState([]); 
const [title, setTitle] = useState("");
const [price, setPrice] = useState("");
const [loading, setLoading] = useState(true); 
const [error, setError] = useState("");
// Fetch products from API 
useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then((res) => {
if (!res.ok) {
throw new Error("Failed to fetch products");
}
return res.json();
})
.then((data) => { 
setProducts(data); 
setLoading(false);
})
.catch((err) => { 
setError(err.message); 
setLoading(false);
});
}, []);
const handleAddProduct = (e) => { 
e.preventDefault();
if (!title || !price) {
alert("Please enter both title and price"); 
return;
}
const newProduct = {
id: Date.now(), 
title,
price: parseFloat(price),
};
setProducts((prev) => [newProduct, ...prev]); 
setTitle("");
setPrice("");
};
const handleDelete = (id) => {
if (window.confirm("Are you sure you want to delete this product?")) { 
setProducts((prev) => prev.filter((product) => product.id !== id));
}
};
if (loading) return <p>Loading products...</p>; 
if (error) return <p>Error: {error}</p>;
return (
<div>
<h2>Products</h2>
<form onSubmit={handleAddProduct} style={{ marginBottom: "20px" }}>
<input 
type="text"
placeholder="Product Title" 
value={title}
onChange={(e) => setTitle(e.target.value)} 
style={{ marginRight: "10px" }}
/>
<input 
type="number" 
placeholder="Price" 
value={price}
onChange={(e) => setPrice(e.target.value)} 
style={{ marginRight: "10px" }}
/>
<button type="submit">Add Product</button>
</form>
<ul>
{products.map((product) => (
<li key={product.id} style={{ marginBottom: "10px" }}>
{product.title} - ${product.price}
<button
onClick={() => handleDelete(product.id)} 
style={{ marginLeft: "10px" }}
>
Delete
</button>
</li>
))}
</ul>
</div>
);
};
export default Products;