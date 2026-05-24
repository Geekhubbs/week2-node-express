require('dotenv').config()

const express = require('express')
const app = express()


const port = process.env.PORT;
const path = require('path');


//Json Parsing
app.use(express.json());

//Custom middleware
app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`)
    next();
})

//Static html
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.send('Welcome to My Week 2 API 🚀')
})

//Post /user
app.post("/user", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "name or email are required"
        });
    }

    res.json({
        message: `Hello ${name}`
    });

});

//Get /user/:id
app.post("/user/:id", (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} profile`);
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})