function SmileOSButton({ children, onClick }) {
  return (
    <button
    onClick={onClick}
      className="font-os bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-950 text-white hover:from-zinc-950 hover:to-zinc-950 hover:text-red-700 border-4 border-black p-2 rounded-lg transition-colors duration-300 cursor-pointer"
    >
      {children}
    </button>
  );
}

export default SmileOSButton;
