function SmileOSButton({ children, ...props }) {
  return (
    <button
      className="bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-950 text-white hover:from-zinc-950 hover:to-zinc-950 hover:text-red-700 border-4 border-zinc-950 p-2 rounded-lg transition-colors duration-300 cursor-pointer"
      {...props}
    >
      {children}
    </button>
  );
}

export default SmileOSButton;
