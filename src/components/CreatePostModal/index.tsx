import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Image as ImageIcon, Loader2, X } from "lucide-react";
import { motion } from "motion/react";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { CreatePostModalProps, PostFormValues } from "./props";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE, postSchema } from "./settings";
import { cn } from "@app/lib/utils";
import { apiFetch } from "@app/api/client";


export function CreatePostModal({isOpen, onClose, onSuccess}: CreatePostModalProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      caption: "",
    },
  });

  const imageFile = watch("image");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setValue("image", selectedFile, { shouldValidate: true });

    if (selectedFile.size <= MAX_FILE_SIZE && ACCEPTED_IMAGE_TYPES.includes(selectedFile.type)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (data: PostFormValues) => {
    setLoading(true);
    setSubmitError(null);

    try {
      const formData = new FormData();
      formData.append("image", data.image);
      formData.append("caption", data.caption);
      formData.append("author", "Alex"); // Mocked author

      // In a real app:
      const res = await apiFetch("/posts", { method: "POST", body: formData, headers: {} });

      onSuccess();
      handleClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setPreview(null);
    setSubmitError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.15}}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.15}}
        onClick={handleClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <motion.div
        initial={{scale: 0.96, opacity: 0, y: 8}}
        animate={{scale: 1, opacity: 1, y: 0}}
        exit={{scale: 0.98, opacity: 0, y: 8}}
        transition={{type: "spring", stiffness: 520, damping: 38}}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-100">
          <h2 className="font-semibold text-zinc-900">Create new post</h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-zinc-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-zinc-500"/>
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col overflow-y-auto">
          {preview ? (
            <div className="p-6">
              <div className="h-56 sm:h-64 rounded-xl bg-black overflow-hidden border border-zinc-100 relative group">
                <img src={preview} alt="Preview" className="w-full h-full object-contain"/>
                <button
                  type="button"
                  onClick={() => {
                    setPreview(null);
                    setValue("image", undefined as any);
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/70 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4"/>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "h-44 rounded-xl border border-dashed border-zinc-200 bg-zinc-50 hover:bg-zinc-100",
                  "flex items-center justify-between gap-4 px-5 transition-colors cursor-pointer",
                  errors.image && "border-red-300 bg-red-50/30"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-full",
                    errors.image ? "bg-red-100" : "bg-zinc-200"
                  )}>
                    <ImageIcon className={cn(
                      "w-6 h-6",
                      errors.image ? "text-red-600" : "text-zinc-600"
                    )}/>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-800">Upload an image</p>
                    <p className="text-xs text-zinc-500">PNG/JPG, max 1MB</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium border border-zinc-200 bg-white hover:bg-zinc-50 rounded-lg transition-colors"
                >
                  Choose file
                </button>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              {errors.image && (
                <p className="mt-2 text-xs text-red-600 font-medium">
                  {errors.image.message as string}
                </p>
              )}
            </div>
          )}

          <div className="p-6 space-y-4">
            {(submitError || errors.caption) && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                <AlertCircle className="w-4 h-4 shrink-0"/>
                {submitError || errors.caption?.message}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1 tracking-wider">
                Caption
              </label>
              <textarea
                {...register("caption")}
                placeholder="Write a caption..."
                className={cn(
                  "w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-zinc-200 outline-none transition-all resize-none h-24 text-zinc-800",
                  errors.caption && "border-red-300 focus:ring-red-100"
                )}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !isValid}
              className={cn(
                "w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2",
                loading || !isValid
                  ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                  : "bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.98]"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin"/>
                  Posting...
                </>
              ) : (
                "Post"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
