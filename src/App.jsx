function App() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-72 bg-white rounded-xl shadow-lg overflow-hidden">

        <img
          src="https://picsum.photos/300/200"
          alt="Random"
          className="w-full h-48 object-cover"
        />

        <div className="p-4">
          <h2 className="text-xl font-bold">Fahiza</h2>

          <p className="text-gray-600 mt-2">
            React Developer and Web Development Learner.
          </p>

          <div className="flex mt-3 text-yellow-500 text-xl">
            ⭐⭐⭐⭐⭐
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;