import express from 'express';

const app = express();

//PORT
const port = 5000;

app.use(express.json());

//1. root route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Express.js Server. This root route'
    });
});

//2. about route
app.get('/about', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Express.js Server. This is about page'
    });
});

//3. contact route
app.get('/contact', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Express.js Server. This is contact page'
    });
});

// 4. /services route
app.get("/services", (req, res) => {
    res.status(200).json({
        message: 'Welcome to Express.js Server. This is services page. you will find our services'
    });
});

//5. students routes
app.get("/students", (req, res) => {
    res.status(200).json({
        message: 'Welcome to Express.js Server. This is students page. you will find our students list'
    });
});


app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});