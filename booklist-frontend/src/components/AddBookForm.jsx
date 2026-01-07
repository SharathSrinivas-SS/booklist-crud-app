import { useState } from "react";


 export default function AddBookForm( {onAdd} ) {
     const [title, setTitle] = useState("");
     const [author, setAuthor] = useState("")
     const [isbn, setIsbn] = useState("")

     const submit = (e) => {
         e.preventDefault();
         onAdd({title, author, isbn});
         setTitle("");
         setAuthor("")
         setIsbn("")
     };

     return (
     <div className="container">
       <form onSubmit={submit} >
           <h3>Add Books</h3>

           <input
                placeholder="title"
                value={title}
                onChange={e => setTitle(e.target.value)}
           />

           <input
               placeholder="author"
               value={author}
               onChange={e => setAuthor(e.target.value)}
           />

           <input
               placeholder="isbn"
               value={isbn}
               onChange={e => setIsbn(e.target.value)}
           />

           <button type="submit">Add</button>
       </form>
     </div>
     );
}