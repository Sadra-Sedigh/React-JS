import React, {useState } from "react";
import Header from "./components/Header";
import { Hero } from "./components/Hero";
import { Plans } from "./components/Plans";
import { Review } from "./components/review";
import { Form } from "./components/form";
import { Footer } from "./components/footer";

function App() {
  const [form, setForm] = useState(false);

  function showForm() {
    setForm((value) => !value);
  }

  return (
    <>
      <Header showForm={showForm} buttonText={form ? "Main" : "Form"} />
      {form ? <Form /> : (
        <>
          <Hero />
          <Plans />
          <Review />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
