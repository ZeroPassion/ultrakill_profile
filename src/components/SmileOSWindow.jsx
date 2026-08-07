function SmileOSWindow({ children, ...props }) {
  return (
    // Main Containerr
    <div className="max-w-3xl mx-auto p-4">
      {/* Computadora */}
      <div className="border-4 border-yellow-500 rounded-xl overflow-hidden shadow-2xl">
        {/* Header */}
        <header className="flex flex-row justify-center items-center bg-red-800 border-4 border-red-950 p-2">
          <h1 className="flex-4 text-white text-3xl pl-10 font-(family-name:--os-font) font-bold">
            Smile OS <sub>2.0</sub>
          </h1>
          <ul className="list-unstyled flex flex-row items-center justify-evenly flex-2">
            <span className="text-red-950 fw-bold w-10 h-10 flex items-center justify-center border-4 border-red-950 rounded-xl font-mono text-lg cursor-pointer hover:bg-red-700 font-black">
              -
            </span>
            <span className="text-red-950 fw-bold w-10 h-10 flex items-center justify-center border-4 border-red-950 rounded-xl font-mono text-lg cursor-pointer hover:bg-red-700 font-black">
              +
            </span>
            <span className="text-red-950 fw-bold w-10 h-10 flex items-center justify-center border-4 border-red-950 rounded-xl font-mono text-lg cursor-pointer hover:bg-red-700 font-black">
              O
            </span>
          </ul>
        </header>
        {/* Main */}
        <main className="bg-zinc-800 h-auto flex flex-row p-3 gap-5">
          {children}
        </main>
      </div>
    </div>
  );
}
export default SmileOSWindow;
