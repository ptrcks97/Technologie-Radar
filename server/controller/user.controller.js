import { connectDB } from '../config/db.config.js';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcrypt';

const getUser = async (req, res) => {
    const { userCollection } = await connectDB();
    const result = await userCollection.find({}).toArray();
    const mappedUsers = result.map(u=>({
      id: u._id.toString(),
      username: u.username,
      email: u.email,
      role: u.role,
    }))
  res.json(mappedUsers);
};

const getUserById = async (req, res) => {
    const { userCollection } = await connectDB();
    const result = await userCollection.findOne({ _id: new ObjectId(req.params.id) });

    if (result) {
        res.send(result);
    } else {
        res.status(404);
    }
};

const postUser = async (req, res) => {
  const { userCollection } = await connectDB();
  const {username, email, role, password} = req.body ?? {};

  if(!username || !email || !role || !password) {
    return res.status(400).json({error: 'Missing required fields'});
  }

  const hash = await bcrypt.hash(password, 12);

  const userToInsert ={
    username,
    email,
    role,
    hash,
    createdAt: new Date(),
  }

  const result = await userCollection.insertOne(userToInsert);

  return res.status(200).json({
    id: result.insertedId.toString(),
    username,
    email,
    role,
  })
};

const updateUser = async (req, res) => {
  const { userCollection } = await connectDB();
  const {id} = req.params;

  if(!ObjectId.isValid(id)) {
    res.status(400).json({error: "Invalid id"});
  }
  const {_id, id:bodyId, ...update} = req.body ?? {}
  if(!update || Object.keys(update).length === 0) {
    res.status(400).json({error: "Invalid update"});
  }

  const result = await userCollection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    {$set: update },
    {returnDocument: "after"}
  )
  if(result.matchedCount === 0) {
    return res.status(404).json({error: "User not found"});
  }

  const u = result.value;
  return res.json({
    id: u._id.toString(),
    username: u.username,
    email: u.email,
    role: u.role,
  })
};

const deleteUser = async (req, res) => {
  const { userCollection } = await connectDB();
  const {id} = req.params;
  if(!ObjectId.isValid(id)) {
    res.status(400).json({error: "Invalid id"});
  }
  const result = await userCollection.deleteOne({ _id: new ObjectId(id) });
  if(result.deletedCount === 0) {
    return res.status(404).json({error: "User not found"});
  }
  return res.status(204);
};

export {getUser, postUser, getUserById, updateUser, deleteUser};
