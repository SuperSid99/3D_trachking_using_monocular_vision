"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";

type Props = {
  onPick: (file?: File) => void;
  fileName?: string | null;
  maxSizeBytes?: number; // default 1GB need to restrict size
};

export default function UploadPanel({
  onPick,
  fileName,
  maxSizeBytes = 1024 * 1024 * 1024,
}: Props) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (accepted: File[], rejections: FileRejection[]) => {
      setError(null);

      if (rejections?.length) {
        const r = rejections[0];
        const msg =
          r?.errors?.[0]?.code === "file-too-large"
            ? "File too large"
            : r?.errors?.[0]?.message || "Unsupported file";
        setError(msg);
        onPick(undefined);
        setPreviewUrl(null);
        return;
      }

      const file = accepted?.[0];
      if (!file) {
        onPick(undefined);
        setPreviewUrl(null);
        return;
      }
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onPick(file);
    },
    [onPick]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { "video/*": [] },
    maxSize: maxSizeBytes,
  });

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const dropClasses = useMemo(
    () =>
      [
        "rounded-2xl border-2 border-dashed cursor-pointer transition",
        "p-8 text-center",
        isDragActive
          ? "border-blue-500 bg-blue-500/10"
          : "border-neutral-700 hover:border-neutral-600 bg-neutral-900/60",
      ].join(" "),
    [isDragActive]
  );

  return (
    <div className="space-y-4">
      {/* Drop area */}
      <div {...getRootProps()} className={dropClasses}>
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-2">
          <div className="h-10 w-10 rounded-full grid place-items-center border border-neutral-700">
            <span className="text-sm">↑</span>
          </div>
          <p className="text-lg font-medium">Drag & drop a video here</p>
          <p className="text-sm text-neutral-400">…or click to choose (MP4 / MOV / common formats)</p>
          {fileName && (
            <div className="mt-2 text-xs text-neutral-400">
              Selected: <span className="text-neutral-300">{fileName}</span>
            </div>
          )}
          {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
        </div>
      </div>

      <div className="w-full rounded-xl border border-dashed border-neutral-700 max-h-[360px] overflow-hidden grid place-items-center">
        {previewUrl ? (
          <video controls className="w-full h-full object-contain" src={previewUrl} />
        ) : (
          <span className="text-neutral-500 text-sm py-20">Video preview</span>
        )}
      </div>
    </div>
  );
}
