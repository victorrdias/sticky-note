interface HeaderProps {
  onCreateNote: () => void;
}

const Header = ({ onCreateNote }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-20 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-gray-900">Sticky Notes</h1>
      </div>

      <button
        onClick={onCreateNote}
        className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all font-medium flex items-center gap-2"
      >
        Add Note
      </button>
    </header>
  );
};

export default Header;
