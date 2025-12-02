use("alvionStudio");

db.photographySessions.insertMany([
  {
    _id: 1,
    client: {
      firstName: "Ivan",
      lastName: "Petrov",
      email: "ivan.petrov@example.com",
    },
    location: { city: "Sofia", country: "Bulgaria" },
    date: ISODate("2025-03-10"),
    type: "Wedding",
    price: 1500,
    services: ["photo", "video", "drone"],
    tags: ["wedding", "premium", "outdoor"],
    deliveredPhotos: 350,
  },
  {
    _id: 2,
    client: {
      firstName: "Maria",
      lastName: "Dimitrova",
      email: "maria.d@example.com",
    },
    location: { city: "Plovdiv", country: "Bulgaria" },
    date: ISODate("2025-02-18"),
    type: "Portrait",
    price: 250,
    services: ["photo"],
    tags: ["portrait", "studio"],
    deliveredPhotos: 40,
  },
  {
    _id: 3,
    client: {
      firstName: "Georgi",
      lastName: "Stoyanov",
      email: "georgi.s@example.com",
    },
    location: { city: "Varna", country: "Bulgaria" },
    date: ISODate("2025-04-05"),
    type: "Event",
    price: 600,
    services: ["photo", "video"],
    tags: ["event", "corporate", "indoor"],
    deliveredPhotos: 180,
  },
  {
    _id: 4,
    client: {
      firstName: "Elena",
      lastName: "Koleva",
      email: "elena.k@example.com",
    },
    location: { city: "Sofia", country: "Bulgaria" },
    date: ISODate("2025-01-28"),
    type: "Couple",
    price: 300,
    services: ["photo"],
    tags: ["couple", "outdoor", "sunset"],
    deliveredPhotos: 55,
  },
  {
    _id: 5,
    client: {
      firstName: "Nikola",
      lastName: "Ivanov",
      email: "nikola.i@example.com",
    },
    location: { city: "Burgas", country: "Bulgaria" },
    date: ISODate("2025-06-15"),
    type: "Wedding",
    price: 1700,
    services: ["photo", "video", "drone"],
    tags: ["wedding", "sea", "sunset"],
    deliveredPhotos: 420,
  },
  {
    _id: 6,
    client: {
      firstName: "Viktoria",
      lastName: "Georgieva",
      email: "viktoria.g@example.com",
    },
    location: { city: "Sofia", country: "Bulgaria" },
    date: ISODate("2025-05-20"),
    type: "Branding",
    price: 800,
    services: ["photo", "video"],
    tags: ["brand", "studio", "product"],
    deliveredPhotos: 120,
  },
  {
    _id: 7,
    client: {
      firstName: "Petar",
      lastName: "Hristov",
      email: "petar.h@example.com",
    },
    location: { city: "Ruse", country: "Bulgaria" },
    date: ISODate("2025-03-22"),
    type: "Event",
    price: 500,
    services: ["photo"],
    tags: ["event", "conference"],
    deliveredPhotos: 150,
  },
  {
    _id: 8,
    client: {
      firstName: "Simona",
      lastName: "Ilieva",
      email: "simona.i@example.com",
    },
    location: { city: "Sofia", country: "Bulgaria" },
    date: ISODate("2025-07-01"),
    type: "Fashion",
    price: 900,
    services: ["photo"],
    tags: ["fashion", "studio", "editorial"],
    deliveredPhotos: 80,
  },
  {
    _id: 9,
    client: {
      firstName: "Alex",
      lastName: "Yordanov",
      email: "alex.y@example.com",
    },
    location: { city: "Veliko Tarnovo", country: "Bulgaria" },
    date: ISODate("2025-04-30"),
    type: "Couple",
    price: 320,
    services: ["photo", "drone"],
    tags: ["couple", "castle", "sunrise"],
    deliveredPhotos: 60,
  },
  {
    _id: 10,
    client: {
      firstName: "Kristina",
      lastName: "Mihaylova",
      email: "kristina.m@example.com",
    },
    location: { city: "Sofia", country: "Bulgaria" },
    date: ISODate("2025-02-05"),
    type: "Portrait",
    price: 220,
    services: ["photo"],
    tags: ["portrait", "studio", "blackandwhite"],
    deliveredPhotos: 35,
  },
]);

db.photographySessions.createIndex({ "location.city": 1, type: 1 });

db.photographySessions.insertOne({
  _id: 11,
  client: {
    firstName: "Martin",
    lastName: "Kolev",
    email: "martin.k@example.com",
  },
  location: { city: "Sofia", country: "Bulgaria" },
  date: ISODate("2025-08-10"),
  type: "Event",
  price: 550,
  services: ["photo"],
  tags: ["event", "indoor"],
  deliveredPhotos: 140,
});

db.photographySessions.deleteOne({
  type: "Portrait",
  "location.city": "Sofia",
  price: { $lt: 250 },
});

db.photographySessions.updateOne(
  { "client.email": "ivan.petrov@example.com" },
  {
    $inc: { price: 100 },
    $addToSet: { tags: "vip" },
  }
);

db.photographySessions.find({
  "location.city": "Sofia",
  $or: [
    {
      $and: [
        { type: { $in: ["Wedding", "Event"] } },
        { price: { $gte: 1000 } },
      ],
    },
    { services: "drone" },
  ],
});

db.photographySessions.aggregate([
  {
    $group: {
      _id: "$type",
      averagePrice: { $avg: "$price" },
      totalSessions: { $sum: 1 },
    },
  },
  { $sort: { averagePrice: -1 } },
]);

db.photographySessions.find({}).sort({ date: -1, price: -1 });
