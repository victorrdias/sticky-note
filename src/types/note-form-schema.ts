import { z } from "zod";

export const createNoteSchema = (
  screenWidth: number = window.innerWidth,
  screenHeight: number = window.innerHeight
) => {
  const HEADER_HEIGHT = 64; // 4rem header
  const contentHeight = screenHeight - HEADER_HEIGHT;

  return z
    .object({
      x: z
        .number()
        .min(0)
        .max(screenWidth - 150, {
          message: `X position must be between 0 and ${screenWidth - 150}`,
        }),
      y: z
        .number()
        .min(0, "Y position must be at least 0")
        .max(contentHeight - 150, {
          message: `Y position must be between 0 and ${contentHeight - 150}`,
        }),
      width: z.number().min(150).max(800),
      height: z.number().min(150).max(800),
      content: z.string().optional(),
      color: z.string(),
    })
    .refine(
      (data) => {
        return data.x + data.width <= screenWidth;
      },
      {
        message: `Note would exceed screen width boundary`,
        path: ["x"],
      }
    )
    .refine(
      (data) => {
        return data.y + data.height <= contentHeight;
      },
      {
        message: `Note would exceed screen height boundary`,
        path: ["y"],
      }
    );
};

export type CreateNoteFormData = z.infer<ReturnType<typeof createNoteSchema>>;

export interface CreateNoteFormProps {
  onClose: () => void;
  onSubmit: (data: CreateNoteFormData) => void;
  isPending?: boolean;
}
