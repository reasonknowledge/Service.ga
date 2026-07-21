"use client"

import { AlertCircleIcon, ImageIcon, UploadIcon, XIcon } from "lucide-react"
import { useFileUpload, type FileWithPreview } from "@/hooks/use-file-upload"
import { Button } from "@/components/ui/button"

interface SingleImageUploadProps {
  onFileChange?: (file: FileWithPreview | null) => void
  initialFile?: {
    id: string
    name: string
    size: number
    type: string
    url: string
  }
}

export default function SingleImageUpload({
  onFileChange,
  initialFile,
}: SingleImageUploadProps) {
  const maxSize = 2 * 1024 * 1024 // 2 Mo
  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
      clearFiles,
    },
  ] = useFileUpload({
    accept: "image/svg+xml,image/png,image/jpeg,image/jpg,image/gif",
    initialFiles: initialFile ? [initialFile] : [],
    maxFiles: 1,
    maxSize,
    multiple: false,
    onFilesAdded: (newFiles) => {
      // Vérifier la taille avant d'accepter
      for (const fileWrapper of newFiles) {
        const file = fileWrapper.file
        if (file instanceof File && file.size > maxSize) {
          // Fichier trop grand - ne pas accepter
          return
        }
      }
      // Si tout est ok, appeler onFileChange
      onFileChange?.(newFiles[0] || null)
    },
    onFilesChange: () => {
      // Ne rien faire ici, géré par onFilesAdded
    },
  })

  const currentFile = files[0]

  const handleRemove = () => {
    if (currentFile) {
      removeFile(currentFile.id)
    }
    clearFiles()
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Drop area */}
      <div
        className="relative flex min-h-40 flex-col items-center overflow-hidden rounded-xl border border-dashed border-input p-4 transition-colors not-data-[files]:justify-center has-[input:focus]:border-ring has-[input:focus]:ring-[3px] has-[input:focus]:ring-ring/50 data-[dragging=true]:bg-accent/50"
        data-dragging={isDragging || undefined}
        data-files={currentFile ? true : undefined}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          {...getInputProps()}
          aria-label="Upload profile photo"
          className="sr-only"
        />
        {currentFile ? (
          <div className="flex w-full flex-col items-center gap-3">
            <div className="relative h-32 w-32 overflow-hidden rounded-full bg-accent">
              <img
                alt={currentFile.file.name}
                className="size-full object-cover"
                src={currentFile.preview}
              />
              <Button
                aria-label="Remove image"
                className="absolute -top-1 -right-1 size-7 rounded-full border-2 border-background shadow-none focus-visible:border-background"
                onClick={handleRemove}
                size="icon"
                type="button"
              >
                <XIcon className="size-4" />
              </Button>
            </div>
            <p className="max-w-full truncate text-sm text-muted-foreground">
              {currentFile.file.name}
            </p>
            <Button
              onClick={openFileDialog}
              size="sm"
              variant="outline"
              type="button"
            >
              <UploadIcon
                aria-hidden="true"
                className="-ms-0.5 size-3.5 opacity-60"
              />
              Changer la photo
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
            <div
              aria-hidden="true"
              className="mb-2 flex size-14 shrink-0 items-center justify-center rounded-full border bg-background"
            >
              <ImageIcon className="size-5 opacity-60" />
            </div>
            <p className="mb-1 text-sm font-medium">Déposez votre photo ici</p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG ou GIF (max. 2 Mo)
            </p>
            <Button
              className="mt-4"
              onClick={openFileDialog}
              variant="outline"
              type="button"
            >
              <UploadIcon aria-hidden="true" className="-ms-1 opacity-60" />
              Sélectionner une photo
            </Button>
          </div>
        )}
      </div>

      {errors.length > 0 &&
        errors[0] !== "File size exceeds the maximum allowed size" && (
          <div
            className="flex items-center gap-1 text-xs text-destructive"
            role="alert"
          >
            <AlertCircleIcon className="size-3 shrink-0" />
            <span>Erreur: {errors[0]}</span>
          </div>
        )}
    </div>
  )
}
