# Product CRUD API

This project demonstrates CRUD operations using Node.js, Express, MongoDB, and Mongoose.

## Installation

1. Install dependencies
```
npm install
```

2. Start MongoDB locally

3. Run the server
```
npm start
```

Server runs at:
```
http://localhost:3000
```

## API Endpoints

Create Product  
POST /products

Get All Products  
GET /products

Get Single Product  
GET /products/:id

Update Product  
PUT /products/:id

Delete Product  
DELETE /products/:id

## Example JSON

{
"name": "Wireless Mouse",
"price": 29.99,
"category": "Electronics",
"inStock": true
}