import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Books from "../components/Books";
import BookByTitle from "../components/BookByTitle";
import AddBookForm from "../components/AddBookForm";

function App() {
  return (
    <>
      <AddBookForm />
      <Books />
      <BookByTitle title="Don Quixote" />
    </>
  );
}

export default App;
