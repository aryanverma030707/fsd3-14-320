
import Book from "./components/Book";
import { b1, b2, b3, b4 } from "./data/books";

function App() {
  return (
    <>
      <h1 className="title">My Book Collection</h1>
      <div className="container">
        <Book book={b1} />
        <Book book={b2} />
        <Book book={b3} />
        <Book book={b4} />
      </div>
    </>
  );
}
export default App;
