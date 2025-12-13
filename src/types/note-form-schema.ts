import { z } from "zod";

export const createNoteSchema = z.object({
  x: z.number().min(0),
  y: z.number().min(0),
  width: z.number().min(150).max(800),
  height: z.number().min(150).max(800),
  content: z.string().optional(),
  color: z.string(),
});

export type CreateNoteFormData = z.infer<typeof createNoteSchema>;

export interface CreateNoteFormProps {
  onClose: () => void;
  onSubmit: (data: CreateNoteFormData) => void;
  isPending?: boolean;
}
