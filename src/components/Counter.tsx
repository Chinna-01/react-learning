import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white text-black rounded-lg shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        Count: {count}
      </h2>

      <div className="flex gap-3">
        <button
          className="px-4 py-2 border rounded hover:bg-gray-100"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          className="px-4 py-2 border rounded hover:bg-gray-100"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>

        <button
          className="px-4 py-2 border rounded hover:bg-gray-100"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;