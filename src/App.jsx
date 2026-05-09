import { useState } from "react";
import useInputValidation from "./components/useInputValidate";

function App() {
  const fristname = useInputValidation("");
  const lastname = useInputValidation("");

  const validateColorFristname = fristname.validateInput()
    ? "text-red-500"
    : null;

  const validateColorLastname = lastname.validateInput()
    ? "text-red-500"
    : null;
  return (
    <div className="w-1/2 mx-auto mb-5">
      <div className="border p-3 mt-5 rounded">
        <p className="text-center text-2xl font-semibold mb-4">Register</p>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Firstname"
            className={`border border-gray-300 rounded px-3 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400 ${validateColorFristname}`}
            value={fristname.value}
            onChange={fristname.onChange}
          />

          <input
            type="text"
            placeholder="Lastname"
            className={`border border-gray-300 rounded px-3 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400 ${validateColorLastname}`}
            value={lastname.value}
            onChange={lastname.onChange}
          />
        </div>
        <button className="mt-3 btn btn-success"> send data</button>
      </div>
    </div>
  );
}

export default App;
