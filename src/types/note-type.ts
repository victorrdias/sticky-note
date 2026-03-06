export interface NoteType {
  id: string;
  tabId: string;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  content: string;
  color: string;
  zIndex: number;
}
