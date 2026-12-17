import { useState } from "react";
import "./App.css";

function App() {
  const [addinput, setaddinput] = useState("");
  const [addtodos, settodos] = useState([]);
  const [addIndex, setIndex] = useState(null);
  const [editText, setEditText] = useState(null);

  function handletodos() {
    if (addinput.trim() === "") return;
    settodos([...addtodos, addinput]);
    setaddinput("");
  }

  function handleDelete(index) {
    const updateTodos = addtodos.filter((todo, i) => {
      return i !== index;
    });
    settodos(updateTodos);
  }

  function handleEdit() {}

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-12 px-4">
        {/* Main Container */}
        <div className="w-full max-w-md">
          {/* Heading */}
          <h1 className="text-4xl font-bold text-center underline mb-8">
            Todo Application
          </h1>

          {/* Input + Button Group (Side-by-Side) */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Doe"
              value={addinput}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
              onChange={(e) => setaddinput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handletodos();
                }
              }}
            />
            <button
              onClick={handletodos}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg whitespace-nowrap"
            >
              Add Todo
            </button>
          </div>

          <div className="mt-6">
            {addtodos.map((todo, index) => (
              <div
                key={index}
                className="bg-white p-3 rounded-lg flex justify-between items-center shadow mb-2"
              >
                <span>{todo}</span>

                {/* THIS DIV WRAPS BOTH BUTTONS TOGETHER */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
