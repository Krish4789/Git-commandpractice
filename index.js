const express = require('express');
moongose = require('mongoose');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

moongose.connect('mongodb://127.0.0.1:27017/test').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
});

app.listen(4334, () => {
    console.log(`Server is running on port ${port}`);
});

const port = 3000;