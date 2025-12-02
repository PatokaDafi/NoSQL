use("TaskLanguageDB");

db.people.drop();
db.people.insertMany([
  { name: "Ivan", city: "Varna", age: 28, languages: ["English", "Bulgarian"] },
  {
    name: "Sarah",
    city: "Seattle",
    state: Washington,
    age: 35,
    languages: ["English", "French", "Spanish"],
  },
  {
    name: "Luis",
    city: "New Mexico",
    age: 40,
    languages: ["Spanish", "English"],
  },
  {
    name: "Marta",
    city: "Stockholm",
    age: 32,
    languages: ["Swedish", "English", "German"],
  },
  { name: "Hans", city: "Berlin", age: 45, languages: ["German", "English"] },
  { name: "Pierre", city: "Paris", age: 29, languages: ["French"] },
  {
    name: "Elena",
    city: "Salzburg",
    age: 31,
    languages: ["German", "Spanish"],
  },
  {
    name: "George",
    city: "Las Vegas",
    state: Nevada,
    age: 25,
    languages: ["English", "Spanish"],
  },
  {
    name: "Nina",
    city: "Sofia",
    age: 22,
    languages: ["Bulgarian", "English", "French"],
  },
  {
    name: "Antoan",
    city: "Reno",
    state: Nevada,
    age: 22,
    languages: ["Bulgarian", "English", "French"],
  },
]);

db.people.find({
  city: { $regex: /^S/i },
});

db.people.find({
  languages: { $size: 3 },
});

db.people.find({
  languages: { $nin: ["French"] },
});

db.people.find({
  languages: { $all: ["English", "Spanish"] },
});

db.people.find({
  $and: [{ languages: "German" }, { languages: { $nin: ["Spanish"] } }],
});

db.find({
  state: { $eq: "Nevada" },
});
