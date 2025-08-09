// ==========================
//   Mongoose Checkpoint App
// ==========================

// Load environment variables from .env
require('dotenv').config();

// Require mongoose
const mongoose = require('mongoose');

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ Connection error:", err));

// ==========================
//   Person Schema & Model
// ==========================

// Create the Person schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required string
  age: Number, // number type
  favoriteFoods: [String] // array of strings
});

// Create the Person model
const Person = mongoose.model('Person', personSchema);

// ==========================
//   CRUD Operations
// ==========================

// Create and Save a Record of a Model
const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["Pizza", "Pasta"]
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("Person saved:", data);
    if (done) done(null, data);
  });
};

// Create Many Records with Model.create()
const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("People created:", people);
    if (done) done(null, people);
  });
};

// Use model.find() to Search Your Database
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) return console.error(err);
    console.log(`People named ${personName}:`, people);
    if (done) done(null, people);
  });
};

// Use model.findOne() to Return a Single Matching Document
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) return console.error(err);
    console.log(`First person who likes ${food}:`, person);
    if (done) done(null, person);
  });
};

// Use model.findById()
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    console.log("Found by ID:", person);
    if (done) done(null, person);
  });
};

// Perform Classic Updates: Find, Edit, Save
const findEditThenSave = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    person.favoriteFoods.push("hamburger");
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("Updated person:", updatedPerson);
      if (done) done(null, updatedPerson);
    });
  });
};

// Perform New Updates Using findOneAndUpdate()
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true }, // return updated doc
    (err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("Updated age:", updatedPerson);
      if (done) done(null, updatedPerson);
    }
  );
};

// Delete One Document Using findByIdAndRemove
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return console.error(err);
    console.log("Removed:", removedPerson);
    if (done) done(null, removedPerson);
  });
};

// Delete Many Documents with model.remove()
const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("Removed Mary(s):", result);
    if (done) done(null, result);
  });
};

// Chain Search Query Helpers
const queryChain = (done) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 }) // ascending by name
    .limit(2) // max 2 results
    .select("-age") // hide age
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("Query chain result:", data);
      if (done) done(null, data);
    });
};

// ==========================
//   Example Run
// ==========================

// Uncomment below lines one at a time to test

// createAndSavePerson();
// createManyPeople([{ name: "Mary", age: 25, favoriteFoods: ["burritos", "salad"] },
//                   { name: "Tom", age: 40, favoriteFoods: ["steak", "burritos"] }]);
// findPeopleByName("Mary");
// findOneByFood("burritos");
// findPersonById("PUT_AN_ID_HERE");
// findEditThenSave("PUT_AN_ID_HERE");
// findAndUpdate("Mary");
// removeById("PUT_AN_ID_HERE");
// removeManyPeople();
// queryChain();

