"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Image as ImageIcon, X } from "lucide-react";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { CreatePostModalProps, PostFormValues } from "./props";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE, postSchema } from "./settings";
import { apiFetch } from "@app/api/client";

export function CreatePostModal({ isOpen, onClose, onSuccess }: CreatePostModalProps) {
  const theme = useTheme();
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      caption: "",
    },
  });

  const captionRegister = register("caption");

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

      await apiFetch("/posts", { method: "POST", body: formData, headers: {} });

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

  const hasImageErr = Boolean(errors.image);

  return (
    <Dialog
      open={isOpen}
      onClose={() => handleClose()}
      maxWidth="sm"
      fullWidth
      scroll="paper"
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(8px)",
            bgcolor: alpha(theme.palette.common.black, 0.55),
          },
        },
        paper: {
          sx: {
            borderRadius: 3,
            maxHeight: "90vh",
          },
        },
      }}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pb: 1, borderBottom: 1, borderColor: "divider" }}>
        <Typography component="span" variant="subtitle1" sx={{ fontWeight: 600 }}>
          Create new post
        </Typography>
        <IconButton onClick={handleClose} aria-label="Close" edge="end" size="small">
          <X size={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 0 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column" }}>
          {preview ? (
            <Box sx={{ p: 3 }}>
              <Box
                sx={{
                  height: { xs: 224, sm: 256 },
                  borderRadius: 3,
                  bgcolor: "black",
                  overflow: "hidden",
                  border: 1,
                  borderColor: "divider",
                  position: "relative",
                  "&:hover .remove-preview-btn": { opacity: 1 },
                }}
              >
                <Box component="img" src={preview} alt="" sx={{ width: "100%", height: "100%", objectFit: "contain" }} />
                <IconButton
                  type="button"
                  className="remove-preview-btn"
                  onClick={() => {
                    setPreview(null);
                    setValue("image", undefined as unknown as File);
                  }}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    bgcolor: alpha(theme.palette.common.black, 0.5),
                    color: "common.white",
                    opacity: { xs: 1, sm: 0 },
                    transition: "opacity 0.2s",
                    "&:hover": { bgcolor: alpha(theme.palette.common.black, 0.7) },
                  }}
                  aria-label="Remove image"
                >
                  <X size={16} />
                </IconButton>
              </Box>
            </Box>
          ) : (
            <Box sx={{ p: 3 }}>
              <Box
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                sx={{
                  width: "100%",
                  cursor: "pointer",
                  border: "1px dashed",
                  borderColor: hasImageErr ? "error.main" : "divider",
                  bgcolor: hasImageErr ? alpha(theme.palette.error.main, 0.06) : alpha(theme.palette.text.primary, 0.03),
                  borderRadius: 3,
                  minHeight: 176,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  px: 2.5,
                  py: 2,
                  textAlign: "left",
                  outline: "none",
                  "&:focus-visible": { boxShadow: (t) => `0 0 0 2px ${t.palette.primary.main}` },
                  "&:hover": {
                    bgcolor: hasImageErr ? alpha(theme.palette.error.main, 0.08) : alpha(theme.palette.text.primary, 0.06),
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: "50%",
                      bgcolor: hasImageErr ? alpha(theme.palette.error.main, 0.15) : "action.hover",
                    }}
                  >
                    <ImageIcon size={24} color={hasImageErr ? theme.palette.error.main : theme.palette.text.primary} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Upload an image
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      PNG/JPG, max 1MB
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  component="span"
                  variant="body2"
                  sx={{
                    px: 2,
                    py: 1,
                    fontWeight: 600,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    bgcolor: "background.paper",
                  }}
                >
                  Choose file
                </Typography>
              </Box>

              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" hidden />
              {errors.image && (
                <Typography variant="caption" color="error" sx={{ fontWeight: 600, mt: 1, display: "block" }}>
                  {errors.image.message as string}
                </Typography>
              )}
            </Box>
          )}

          <Box sx={{ p: 3, pt: 0 }}>
            {(submitError || errors.caption) && (
              <Alert severity="error" icon={<AlertCircle size={18} />} sx={{ mb: 2 }}>
                {submitError ?? errors.caption?.message}
              </Alert>
            )}

            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: "block", fontWeight: 600, letterSpacing: "0.06em" }}>
              CAPTION
            </Typography>
            <TextField
              {...captionRegister}
              placeholder="Write a caption..."
              multiline
              minRows={3}
              fullWidth
              error={Boolean(errors.caption)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: alpha(theme.palette.text.primary, 0.03),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={loading || !isValid}
              sx={{ mt: 2, py: 1.5, fontWeight: 600 }}
              startIcon={loading ? <CircularProgress color="inherit" size={18} /> : null}
            >
              {loading ? "Posting…" : "Post"}
            </Button>
          </Box>
        </Box>
      </DialogContent>

    </Dialog>
  );
}
