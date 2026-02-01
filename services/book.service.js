const Book = require("../models/Book");

const ALLOWED_SORT_FIELDS = ["name", "author", "publishDate"];

exports.createBook = async (bookData) => {
  return await Book.create(bookData);
};

exports.getBooks = async (queryParams) => {
  let {
    search,
    author,
    from,
    to,
    page = 1,
    limit = 10,
    sortBy = "publishDate",
    order = "desc"
  } = queryParams;

  // ---- Safety & defaults ----
  page = Number(page) > 0 ? Number(page) : 1;
  limit = Math.min(Number(limit) || 10, 50);
  sortBy = ALLOWED_SORT_FIELDS.includes(sortBy)
    ? sortBy
    : "publishDate";
  order = order === "asc" ? 1 : -1;

  const query = {};

  // ---- Text search (name + description) ----
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } }
    ];
  }

  // ---- Author filter (case-insensitive exact match) ----
  if (author) {
    query.author = new RegExp(`^${author}$`, "i");
  }

  // ---- Publish date range filter (inclusive) ----
  if (from || to) {
    query.publishDate = {};
    if (from) query.publishDate.$gte = new Date(from);
    if (to) query.publishDate.$lte = new Date(to);
  }

  const skip = (page - 1) * limit;

  const [books, total] = await Promise.all([
    Book.find(query)
      .sort({ [sortBy]: order })
      .skip(skip)
      .limit(limit),
    Book.countDocuments(query)
  ]);

  return {
    page,
    limit,
    total,
    results: books
  };
};
