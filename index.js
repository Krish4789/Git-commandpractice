const express = require('express');
const mongoose = require('mongoose');
const { createUser, getUsers } = require('./controller/userController');
const blogRoutes = require('./router/blog_routes');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://127.0.0.1:27017/test').then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
});

app.post('/users', createUser);
app.get('/users', getUsers);
app.use('/blogs', blogRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});