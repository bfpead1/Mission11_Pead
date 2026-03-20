import { useEffect, useState, type ChangeEvent } from 'react';

type Book = {
  bookID: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
};

type BooksResponse = {
  totalCount: number;
  books: Book[];
};

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalCount, setTotalCount] = useState(0);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  useEffect(() => {
    const loadBooks = async () => {
      const response = await fetch(
        `http://localhost:5289/api/books?pageNumber=${pageNumber}&pageSize=${pageSize}&sortOrder=${sortOrder}`
      );

      const data: BooksResponse = await response.json();
      setBooks(data.books);
      setTotalCount(data.totalCount);
    };

    loadBooks();
  }, [pageNumber, pageSize, sortOrder]);

  const handlePageSizeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(event.target.value));
    setPageNumber(1);
  };

  const handleSortChange = () => {
    setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
    setPageNumber(1);
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Online Bookstore</h1>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <label htmlFor="pageSize" className="form-label me-2 mb-0">
            Results per page
          </label>
          <select
            id="pageSize"
            className="form-select d-inline-block w-auto"
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>

        <button className="btn btn-outline-primary" onClick={handleSortChange}>
          Sort by Title: {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
              <th>Classification</th>
              <th>Category</th>
              <th>Number of Pages</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.bookID}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.publisher}</td>
                <td>{book.isbn}</td>
                <td>{book.classification}</td>
                <td>{book.category}</td>
                <td>{book.pageCount}</td>
                <td>${book.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap mt-4">
        <button
          className="btn btn-outline-secondary"
          disabled={pageNumber === 1}
          onClick={() => setPageNumber((current) => current - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            className={`btn ${page === pageNumber ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setPageNumber(page)}
          >
            {page}
          </button>
        ))}

        <button
          className="btn btn-outline-secondary"
          disabled={pageNumber === totalPages}
          onClick={() => setPageNumber((current) => current + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BookList;
