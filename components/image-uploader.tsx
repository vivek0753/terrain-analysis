"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, ImageIcon, X, CheckCircle } from "lucide-react"

interface ImageUploaderProps {
  onImagesUploaded: (images: { before?: File; after?: File }) => void
  uploadedImages: { before?: File; after?: File }
}

export function ImageUploader({ onImagesUploaded, uploadedImages }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState<"before" | "after" | null>(null)

  const handleDrag = useCallback((e: React.DragEvent, type: "before" | "after") => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(type)
    } else if (e.type === "dragleave") {
      setDragActive(null)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent, type: "before" | "after") => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(null)

      const files = e.dataTransfer.files
      if (files && files[0]) {
        const newImages = { ...uploadedImages, [type]: files[0] }
        onImagesUploaded(newImages)
      }
    },
    [uploadedImages, onImagesUploaded],
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
      const files = e.target.files
      if (files && files[0]) {
        const newImages = { ...uploadedImages, [type]: files[0] }
        onImagesUploaded(newImages)
      }
    },
    [uploadedImages, onImagesUploaded],
  )

  const removeImage = useCallback(
    (type: "before" | "after") => {
      const newImages = { ...uploadedImages }
      delete newImages[type]
      onImagesUploaded(newImages)
    },
    [uploadedImages, onImagesUploaded],
  )

  const UploadArea = ({ type, title }: { type: "before" | "after"; title: string }) => {
    const hasImage = uploadedImages[type]
    const isDragging = dragActive === type

    return (
      <Card
        className={`relative transition-all duration-200 ${
          isDragging ? "border-primary bg-primary/5" : "border-border"
        }`}
      >
        <CardContent className="p-6">
          <div
            className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25"
            }`}
            onDragEnter={(e) => handleDrag(e, type)}
            onDragLeave={(e) => handleDrag(e, type)}
            onDragOver={(e) => handleDrag(e, type)}
            onDrop={(e) => handleDrop(e, type)}
          >
            {hasImage ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{hasImage.name}</p>
                  <p className="text-sm text-muted-foreground">{(hasImage.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeImage(type)}
                  className="absolute top-2 right-2"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Drop {title.toLowerCase()} image here</p>
                  <p className="text-sm text-muted-foreground">or click to browse files</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  JPEG, PNG, TIFF, GeoTIFF
                </Badge>
              </div>
            )}

            <input
              type="file"
              accept="image/*,.tiff,.tif"
              onChange={(e) => handleFileInput(e, type)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-primary" />
              <span className="font-medium text-sm">{title}</span>
            </div>
            {hasImage && (
              <Badge variant="outline" className="bg-accent/10 text-accent">
                Ready
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <UploadArea type="before" title="Before Disaster" />
        <UploadArea type="after" title="After Disaster" />
      </div>

      {uploadedImages.before && uploadedImages.after && (
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-accent" />
            <p className="font-medium text-accent">Images Ready for Processing</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Both before and after images have been uploaded successfully. You can now proceed to preprocessing.
          </p>
        </div>
      )}
    </div>
  )
}
