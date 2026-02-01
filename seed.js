require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./models/Book");

mongoose.connect(process.env.MONGO_URI);

const books = [
  {
    name: "Clean Code",
    description: "A handbook of agile software craftsmanship.",
    author: "Robert C. Martin",
    publishDate: new Date("2008-08-01")
  },
  {
    name: "The Pragmatic Programmer",
    description: "Journey to mastery in software development.",
    author: "Andrew Hunt",
    publishDate: new Date("1999-10-20")
  },
  {
    name: "You Don’t Know JS",
    description: "Deep dive into JavaScript core mechanisms.",
    author: "Kyle Simpson",
    publishDate: new Date("2015-12-27")
  },
  {
    name: "Design Patterns",
    description: "Elements of reusable object-oriented software.",
    author: "Erich Gamma",
    publishDate: new Date("1994-10-21")
  },
  {
    name: "Refactoring",
    description: "Improving the design of existing code.",
    author: "Martin Fowler",
    publishDate: new Date("1999-07-08")
  },
  {
    name: "JavaScript: The Good Parts",
    description: "Unearthing the excellence in JavaScript.",
    author: "Douglas Crockford",
    publishDate: new Date("2008-05-15")
  },
  {
    name: "Effective Java",
    description: "Best practices for Java programming.",
    author: "Joshua Bloch",
    publishDate: new Date("2001-05-08")
  },
  {
    name: "System Design Interview",
    description: "An insider’s guide to system design interviews.",
    author: "Alex Xu",
    publishDate: new Date("2020-06-01")
  },
  {
    name: "Cracking the Coding Interview",
    description: "189 programming interview questions and solutions.",
    author: "Gayle Laakmann McDowell",
    publishDate: new Date("2015-07-01")
  },
  {
    name: "Introduction to Algorithms",
    description: "Comprehensive guide to modern algorithms.",
    author: "Thomas H. Cormen",
    publishDate: new Date("2009-07-31")
  },
  {
    name: "Head First Design Patterns",
    description: "A brain-friendly guide to design patterns.",
    author: "Eric Freeman",
    publishDate: new Date("2004-10-25")
  },
  {
    name: "Node.js Design Patterns",
    description: "Best practices for building Node.js applications.",
    author: "Mario Casciaro",
    publishDate: new Date("2016-07-18")
  },
  {
    name: "The Clean Coder",
    description: "A code of conduct for professional programmers.",
    author: "Robert C. Martin",
    publishDate: new Date("2011-05-13")
  },
  {
    name: "Soft Skills",
    description: "The software developer’s life manual.",
    author: "John Sonmez",
    publishDate: new Date("2014-12-01")
  },
  {
    name: "Algorithms to Live By",
    description: "The computer science of human decisions.",
    author: "Brian Christian",
    publishDate: new Date("2016-04-19")
  }
];

(async () => {
  try {
    await Book.deleteMany();
    await Book.insertMany(books);
    console.log("✅ Real book seed data inserted successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
})();
