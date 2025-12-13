import StickyNote from "./components/sticky-note";
import CreateNoteForm from "./components/create-note-form";
import TrashZone from "./components/trash-zone";
import { useNotes } from "./hooks/use-notes";
import { useNoteDragManager } from "./hooks/use-note-drag-manager";

function App() {
  const {
    notes,
    isLoading,
    error,
    isFormOpen,
    isCreatingNote,
    createNote,
    updateNote,
    deleteNote,
    bringToFront,
    sendToBack,
    openForm,
    closeForm,
  } = useNotes();

  const {
    trashZoneRef,
    isOverTrash,
    isTrashVisible,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    isNoteOverTrash,
  } = useNoteDragManager();

  return (
    <div className="relative w-screen h-screen bg-gray-100">
      <button
        onClick={openForm}
        className="absolute top-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors font-medium z-10"
      >
        + Add Note
      </button>

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-600 text-lg">Loading notes...</div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-red-600 text-lg">
            Error loading notes: {(error as Error).message}
          </div>
        </div>
      )}

      {!isLoading &&
        !error &&
        notes.map((note) => (
          <StickyNote
            key={note.id}
            note={note}
            onUpdate={updateNote}
            onDelete={deleteNote}
            onBringToFront={bringToFront}
            onSendToBack={sendToBack}
            handleDragStart={handleDragStart}
            handleDragMove={handleDragMove}
            handleDragEnd={handleDragEnd}
            isOverTrash={isNoteOverTrash(note.id)}
          />
        ))}

      <TrashZone
        ref={trashZoneRef}
        isActive={isOverTrash}
        isVisible={isTrashVisible}
      />

      {isFormOpen && (
        <CreateNoteForm
          onClose={closeForm}
          onSubmit={createNote}
          isPending={isCreatingNote}
        />
      )}
    </div>
  );
}

export default App;
