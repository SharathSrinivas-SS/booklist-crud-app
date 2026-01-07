
function BookItem( {book, onDelete} ) {
    return (
        <div className="container">
            <p><strong>Title: </strong>{book.title}</p>
            <p><strong>Author: </strong>{book.author}</p>
            <p><strong>Isbn</strong>{book.isbn}</p>

            <button onClick={() => onDelete(book.id)}>
                Delete
            </button>
        </div>
    );
}

export default BookItem