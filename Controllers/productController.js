const path = require('path');


const getAllProducts = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "product.html"));
}

// GET product by ID
const getProductById = (req, res) => {
    res.send(`Fetching product with ID: ${req.params.id}`);
}

// POST a new product
const addProduct = (req, res) => {
    res.send('Adding a new product');
}

const editProducts = (req, res)=>{
    res.send('Put request called');
}

const deleteProducts = (req, res)=>{
    res.send('Delete request called');
}

// Export the controller functions
module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    editProducts,
    deleteProducts
};