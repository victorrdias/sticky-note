import StickyNote from "./sticky-note";
import CreateNoteForm from "./create-note-form";
import TrashZone from "./trash-zone";
import Header from "./header";
import { useNotesActions } from "../hooks/use-notes-actions";
import { useNoteDragManager } from "../hooks/use-note-drag-manager";
import { useTabs } from "../hooks/use-tabs";
import { ErrorComponent } from "./shared/error-component";
import { LoadingComponent } from "./shared/loading-component";

const Main = () => {
  const { tabs, activeTabId, addTab, setActiveTab } = useTabs();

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
  } = useNotesActions(activeTabId);

  const {
    trashZoneRef,
    isOverTrash,
    isTrashVisible,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    isNoteOverTrash,
  } = useNoteDragManager();

  if (error) return ErrorComponent(error);
  if (isLoading) return LoadingComponent();

  return (
    <div className="w-screen h-screen bg-gray-100 overflow-hidden">
      <Header
        onCreateNote={openForm}
        tabs={tabs}
        activeTabId={activeTabId}
        onAddTab={addTab}
        onSelectTab={setActiveTab}
      />

      <div className="relative w-full h-[calc(100vh-4rem)] mt-16">
        {notes.map((note) => (
          <StickyNote
            key={note.id}
            events={{
              onUpdate: updateNote,
              onDelete: deleteNote,
              onBringToFront: bringToFront,
              onSendToBack: sendToBack,
            }}
            handlers={{ handleDragStart, handleDragMove, handleDragEnd }}
            state={{ note, isOverTrash: isNoteOverTrash(note.id) }}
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
