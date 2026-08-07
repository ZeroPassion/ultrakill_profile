function SmileOSWindow({
  children,
  title = "Smile Os",
  version = "2.0",
  main_style = "",
  main_window = true,
  container_style = "max-w-3xl mx-auto p-4",
}) {
  return (
    // Main Containerrx
    <div className={container_style}>
      {/* Computadora */}
      <div
        className={` ${main_window ? "border-4 border-yellow-500" : ""} rounded-xl overflow-hidden shadow-2xl font-os`}
      >
        {/* Header */}
        <header className="flex flex-row justify-center items-center bg-red-800 border-4 border-red-950 p-2 rounded-t-xl">
          <h1 className="flex-4 text-white text-3xl pl-10 font-bold">
            {title} <sub>{version}</sub>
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
        <main
          className={`bg-zinc-800 h-auto ${main_window ? "" : "border-4 border-zinc-950 border-t-0 rounded-b-xl"} ${main_style}`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
export default SmileOSWindow;
