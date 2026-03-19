import { postSchema } from "@app/components/CreatePostModal/settings";
import * as z from "zod";
export type PostFormValues = z.infer<typeof postSchema>;

export interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}