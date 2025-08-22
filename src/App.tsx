import { useState } from "react";

const App = () => {
  const [testForm, setTestForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(testForm);
    setTestForm({ age: "", email: "", name: "" });
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <h1>THIS IS TEST FORM</h1>
      </div>
      <div>
        <form
          style={{ display: "flex", flexDirection: "column", gap: 4 }}
          onSubmit={(e) => handleSubmit(e)}
        >
          <div>
            <input
              type="text"
              name="name"
              onChange={(e) =>
                setTestForm((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              onChange={(e) =>
                setTestForm((prev) => ({ ...prev, email: e.target.value }))
              }
            />
          </div>
          <div>
            <input
              type="number"
              name="age"
              onChange={(e) =>
                setTestForm((prev) => ({ ...prev, age: e.target.value }))
              }
            />
          </div>
          <div>
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
