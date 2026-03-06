import { connectDB } from '../config/db.config.js';
import { ObjectId } from 'mongodb';

const getTechnology = async (req, res) => {
    const { technologyCollection } = await connectDB();
    const result = await technologyCollection.find({}).toArray();
    res.json(result);
};

const getTechnologyById = async (req, res) => {
    const { technologyCollection } = await connectDB();
    const result = await technologyCollection.findOne({ _id: new ObjectId(req.params.id) });

    if (result) {
        res.send(result);
    } else {
        res.status(404);
    }
};

const postTechnology = async (req, res) => {
    const { technologyCollection } = await connectDB();
    const now = new Date();
    const technologyToInsert = {
      ...req.body,
      created_at: now,
      last_updated_at: now,
    }

    const result = await technologyCollection.insertOne(technologyToInsert);
    const inserted = await technologyCollection.findOne({
      _id: result.insertedId,
    })

    res.status(201).json(inserted);
};

const updateTechnology = async (req, res) => {
  const { technologyCollection } = await connectDB();

  const {id}=req.params;
  if(!ObjectId.isValid(id)) return res.status(400).json({error: 'Technology with ID id is invalid'});
  const{
    name,
    quadrant,
    ring,
    descriptionTechnology,
    description,
    state,
    angle,
    radius
  } = req.body;
  if(state==='published' && (!name||!quadrant||!ring||!descriptionTechnology||!description)){
    return res.status(400).json({error: 'Publishing require all fields'});
  }

  const updateDoc = {
    $set:{},
    $currentDate:{
      last_updated_at: true
    }
  }

  if(name !== undefined) updateDoc.$set.name=name;
  if(quadrant !== undefined) updateDoc.$set.quadrant=quadrant;
  if(ring !== undefined) updateDoc.$set.ring=ring;
  if(descriptionTechnology !== undefined) updateDoc.$set.descriptionTechnology=descriptionTechnology;
  if(description !== undefined) updateDoc.$set.description=description;
  if(state !== undefined) updateDoc.$set.state=state;
  if(angle !== undefined) updateDoc.$set.angle=angle;
  if(radius !== undefined) updateDoc.$set.radius=radius;


const result = await technologyCollection.updateOne(
    { _id: new ObjectId(id) },
    updateDoc
  )


  if(result.matchedCount === 0){
    return res.status(404).json({message: 'Technology not found'});
  }

  const updated = await technologyCollection.findOne({ _id: new ObjectId(id) });
  return res.json(updated)
};

const deleteTechnology = async (req, res) => {
  const {technologyCollection} = await connectDB();
  const {id}= req.params;
  const _id = new ObjectId(id);
  const existing = await technologyCollection.findOne({_id});
  if (!existing) {
    return res.status(404).json({message: 'Technology not found'});
  }
  await technologyCollection.deleteOne({_id});
  return res.status(200).json({message: 'Technology deleted successfully'});
}


const updateTechnologyRing = async (req, res) => {
  const { technologyCollection } = await connectDB();
  const id = new ObjectId(req.params.id);

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({message: 'Invalid ID'});
  }

  const {ring, description} = req.body;
  if (!ring || !description) {
    return res.status(400).json({message: 'ring and description are required'});
  }
  const updateDoc = {
    $set:{
      ring,
      description,
    },
    $currentDate:{
      last_updated_at: true
    }
  }

  const result = await technologyCollection.updateOne(
    { _id: new ObjectId(id) },
    updateDoc
  )


  if(result.matchedCount === 0){
    return res.status(404).json({message: 'Technology not found'});
  }

  const updated = await technologyCollection.findOne({ _id: new ObjectId(id) });
  return res.json(updated)
};

export { getTechnology, getTechnologyById, postTechnology, updateTechnology, updateTechnologyRing, deleteTechnology };
