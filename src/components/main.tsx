import StickyNote from "./sticky-note";
import CreateNoteForm from "./create-note-form";
import TrashZone from "./trash-zone";
import Header from "./header";
import { useNotesActions } from "../hooks/use-notes-actions";
import { useNoteDragManager } from "../hooks/use-note-drag-manager";
import Spinner from "./spinner";

const Main = () => {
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
  } = useNotesActions();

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
    <div className="w-screen h-screen bg-gray-100 overflow-hidden">
      <Header onCreateNote={openForm} />

      <div className="relative w-full h-[calc(100vh-4rem)] mt-16">
        {isLoading && (
          <div className="absolute inset-0 flex items-center flex-col justify-center">
            <Spinner className="h-10 w-10" />
            <div className="text-gray-600 text-lg">
              We are preparing your notes
            </div>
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
    </div>
  );
};

export default Main;
