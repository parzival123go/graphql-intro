const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express'); // Specific Express import
const { buildSchema } = require('graphql');
const { ruruHTML } = require('ruru/server');
const schema = require('./schema/model');

const app = express();
const port = 3000;

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const mongoDB = process.env.MONGODB_URL
mongoose.connect(mongoDB)

const db = mongoose.connection;
db.on('error', (error)=> {
    console.error('MongoDB connection error:', error);
});

db.once('open', () => {
    console.log('Connected to MongoDB database');
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

// 1. Serve the GraphiQL IDE (The User Interface)
app.get('/graphiql', (req, res) => {
  res.type('html');
  res.send(ruruHTML({ endpoint: '/graphql' }));
});

app.use('/graphql', createHandler({
    schema: schema,
    //graphiql: true,
}));