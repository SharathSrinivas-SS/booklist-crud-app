import { useEffect, useState} from "react";
import AddBookForm from "./components/AddBookForm.jsx";
import BookList from "./components/BookList.jsx";
import "./App.css"
function App() {
    const [books, setBooks] = useState([]);

    const fetchBooks = () => {
        fetch("http://localhost:4567/api/v1/books")
            .then(res => res.json())
            .then(data => setBooks(data));
    }

    useEffect(() => {
        fetchBooks();
    }, []);

    const addBook = (book) => {
        fetch("http://localhost:4567/api/v1/books", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(book)
        }).then(fetchBooks)
    }

    const deleteBook = (id) => {
        fetch(`http://localhost:4567/api/v1/books/${id}`, {
            method: "DELETE"
        }).then(fetchBooks)
    }

    return (
        <div className="center-container my-box">
            <h2>Book list</h2>
            <AddBookForm onAdd={addBook} />
            <BookList books={books} onDelete={deleteBook}/>
        </div>
    );
}

export default App