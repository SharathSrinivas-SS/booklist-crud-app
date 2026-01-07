import BookItem from "./BookItem.jsx";

export default function BookList({books, onDelete}) {
    return (
        <div className="container">
            <h3>All books</h3>
            {books.map( book => (
                <BookItem
                    key={book.id}
                    book={book}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}