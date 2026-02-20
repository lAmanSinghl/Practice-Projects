const express = require('express')
const dotenv=require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser=require('body-parser')
const  cors=require("cors")
dotenv.config()

//Connecting URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

//Database Name
const dbName = 'Password_Manager';
const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())

client.connect();
//Get all the password
const db = client.db(dbName)
app.get('/', async(req, res) => {
    const collection=db.collection('passwords')
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})
//Save a password
app.post('/', async(req, res) => {
    const password=req.body
    const db = client.db(dbName) 
    const collection=db.collection('passwords')
    const findResult = await collection.insertOne(password)
    res.json({success:true,result:findResult})
})
//Delete a Password
app.delete('/:id', async (req, res) => {
  const id = req.params.id;

  const collection = db.collection('passwords');

  const result = await collection.deleteOne({ id: id });

  res.json({ success: true, result });
});
app.put('/:id', async (req, res) => {
  const id = req.params.id;
  const updatedPassword = req.body;

  const collection = db.collection('passwords');

  // ❗ Remove _id so MongoDB doesn't try to update it
  delete updatedPassword._id;

  const result = await collection.updateOne(
    { id: id },
    { $set: updatedPassword }
  );

  res.json({ success: true, result });
});



app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
