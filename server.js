//dependencies

const express = require('express'); // load the express js framework
const bodyParser = require('body-parser');//middle ware request body -json
const cors = require('cors');//middle ware to allow the cross origin access(front end 4200<->back end 3000)
const mysql = require('mysql2');// node package to connect the mysql db

const app = express();
const port = 3000;
app.use(cors());//defining the cors for the application
app.use(bodyParser.json());// pareses the json in HTTP request body

//establish connnection with the db
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'angular_db'
});

//verify the connectivity
db.connect(err => {
    if (err) {
        console.error('connection failed check the db details ', err)
    }
    else {
        console.log('connection is done with the mysql database')
    }
});

//response statement to check the express hitting the db or not
app.listen(port, () => { console.log('server port is up on 3000') })

//retrieve all products
app.get('/getProducts', (req, res) => {
    const sql = 'Select * from product'
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Error in fetching the product', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            res.status(200).json(result);
        }
    })
})

//retrieve by id
app.get('/getProduct/:id', (req, res) => {
    const id = req.params.id
    //const sql = 'select * from product where id=?';
    const sql= `
    SELECT
      id,
      name,
      DATE_FORMAT(orderdate, '%Y-%m-%d') AS orderdate,
      TIME_FORMAT(ordertime, '%H:%i:%s') AS ordertime
    FROM product
    WHERE id = ?`;
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error in fetching the product', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            res.status(200).json(result);
        }
    })
})

//adding a product
app.post('/addProduct', (req, res) => {
    const { id, name, orderdate, ordertime } = req.body
    const sql = 'insert into product values(?,?,?,?)';
    db.query(sql, [id, name, orderdate, ordertime], (err, result) => {
        if (err) {
            console.error('Error in adding the product', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            console.log("successfully inserted the product")
            res.status(200).json({ message: 'Product added successfully' });
        }
    })
})

//update a product
app.put('/updateProduct', (req, res) => {
    const { id, name, orderdate, ordertime } = req.body
    const sql = 'update product set name=?,orderdate=?,ordertime=? where id=? ';
    db.query(sql, [name, orderdate, ordertime, id], (err, result) => {
        if (err) {
            console.error('Error in update the product', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            console.log("successfully updated the product")
            res.status(200).json({ message: 'Product updated successfully' });
        }
    })
})

//delete the product by id
app.delete('/deleteProduct/:id', (req, res) => {
    const id = req.params.id
    const sql = 'delete from product where id=?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error in deleting the product', err);
            res.status(500).json({ error: 'An error occured' })
        }
        else {
            res.status(200).json({ message: 'Product deleted successfully' });
        }
    })
})


