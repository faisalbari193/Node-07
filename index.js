const express= require('express');
const {sum}= require('./Sum');
const app= express();
const port= 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get('/products/:id', (req, res) => {
    const {id}= req.params;
    res.send(`Product ID: ${id}`);
});
app.post('/submit', (req, res) => {
    res.send('Form submitted!');
});
app.put('/update', (req, res) => {
    res.send('Data updated!');
});
sum(5, 10);
app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});