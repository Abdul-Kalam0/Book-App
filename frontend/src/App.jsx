import Books from "../components/Books";
import BookByTitle from "../components/BookByTitle";
import AddBookForm from "../components/AddBookForm";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <AddBookForm />
      <Books />
      <BookByTitle title="Norwegian Wood" />
    </>
  );
}

export default App;
