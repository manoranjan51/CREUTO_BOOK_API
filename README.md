<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <!-- <title>Books API — Node.js Interview Task</title>
  <style>
    body {
      font-family: Arial, Helvetica, sans-serif;
      line-height: 1.6;
      margin: 40px;
      background-color: #f9f9f9;
      color: #333;
    }
    h1, h2, h3 {
      color: #222;
    }
    code, pre {
      background: #eee;
      padding: 10px;
      display: block;
      overflow-x: auto;
      border-radius: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
    }
    table, th, td {
      border: 1px solid #ccc;
    }
    th, td {
      padding: 10px;
      text-align: left;
    }
    ul {
      margin-left: 20px;
    }
  </style> -->
</head>
<body>

<h1>📚 Books API — Node.js Interview Task</h1>

<p>
A minimal <strong>Books API</strong> built using <strong>Node.js, Express, and MongoDB (Mongoose)</strong>.
This project demonstrates clean architecture, filtering/search logic, pagination, sorting, and proper API design.
</p>

<hr/>

<h2>🚀 Tech Stack</h2>
<ul>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>MongoDB</li>
  <li>Mongoose</li>
  <li>dotenv</li>
</ul>

<hr/>

<h2>📁 Project Structure</h2>
<pre>
books-api/
│
├── src/
│   ├── config/db.js
│   ├── controllers/book.controller.js
│   ├── services/book.service.js
│   ├── models/Book.js
│   ├── routes/book.routes.js
│   ├── app.js
│   └── server.js
│
├── seed.js
├── .env
├── package.json
└── README.md
</pre>

<hr/>

<h2>⚙️ Environment Setup</h2>

<h3>1️⃣ Install Dependencies</h3>
<pre>npm install</pre>

<h3>2️⃣ Environment Variables</h3>
<p>Create a <code>.env</code> file in the root directory:</p>
<pre>
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/booksdb
</pre>

<p>Make sure MongoDB is running locally.</p>

<hr/>

<h2>▶️ Run the Application</h2>

<h3>Development Mode</h3>
<pre>npm run dev</pre>

<h3>Production Mode</h3>
<pre>npm start</pre>

<p>Server URL:</p>
<pre>http://localhost:5000</pre>

<hr/>

<h2>🌱 Database Seeding</h2>
<p>
The seed script inserts <strong>15+ diverse books</strong> with multiple authors and varied publish dates.
</p>

<pre>npm run seed</pre>

<hr/>

<h2>📌 API Endpoints</h2>

<p><strong>Base URL:</strong></p>
<pre>/api</pre>

<h3>➕ Create Book</h3>
<p><strong>POST</strong> <code>/books</code></p>

<pre>
{
  "name": "Clean Code",
  "description": "A handbook of agile software craftsmanship",
  "author": "Robert Martin",
  "publishDate": "2008-08-01"
}
</pre>

<hr/>

<h3>🔍 Explore Books</h3>
<p><strong>GET</strong> <code>/books</code></p>

<table>
  <tr>
    <th>Parameter</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>search</td>
    <td>Text search on name and description (case-insensitive)</td>
  </tr>
  <tr>
    <td>author</td>
    <td>Filter by author (case-insensitive exact match)</td>
  </tr>
  <tr>
    <td>from</td>
    <td>Publish date from (ISO format)</td>
  </tr>
  <tr>
    <td>to</td>
    <td>Publish date to (ISO format)</td>
  </tr>
  <tr>
    <td>page</td>
    <td>Page number (default: 1)</td>
  </tr>
  <tr>
    <td>limit</td>
    <td>Items per page (default: 10, max: 50)</td>
  </tr>
  <tr>
    <td>sortBy</td>
    <td>name / author / publishDate</td>
  </tr>
  <tr>
    <td>order</td>
    <td>asc or desc</td>
  </tr>
</table>

<h4>Example</h4>
<pre>
GET /books?search=code&author=robert martin&from=2000-01-01&to=2015-12-31
&page=1&limit=5&sortBy=name&order=asc
</pre>

<hr/>

<h2>🧪 Testing</h2>
<ul>
  <li>Tested using Postman</li>
  <li>Verified search, filters, pagination, and sorting</li>
  <li>Tested combined query scenarios</li>
</ul>

<hr/>

<h2>✅ Features Covered</h2>
<ul>
  <li>Create Book API</li>
  <li>Search by name & description</li>
  <li>Filter by author</li>
  <li>Filter by publish date range</li>
  <li>Pagination with limit cap</li>
  <li>Sorting with validation</li>
  <li>Controller–Service architecture</li>
</ul>

<hr/>

<h2>🗣️ Interview Notes</h2>
<ul>
  <li>Controllers handle HTTP logic only</li>
  <li>Services contain business logic</li>
  <li>Code is modular, readable, and scalable</li>
</ul>

<hr/>

<h2>📄 License</h2>
<p>This project is created for <strong>interview and learning purposes</strong>.</p>

</body>
</html>
