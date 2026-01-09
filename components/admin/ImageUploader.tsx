"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";
import { X, Upload } from "lucide-react";

interface ImageUploaderProps {
    name?: string;
    multiple?: boolean;
    onFilesChange?: (files: File[]) => void;
}

export function ImageUploader({ name = "images", multiple = false, onFilesChange }: ImageUploaderProps) {
    const [previews, setPreviews] = useState<string[]>([]);
    const [files, setFiles] = useState<File[]>([]);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            const updatedFiles = [...files, ...newFiles];
            setFiles(updatedFiles);
            if (onFilesChange) onFilesChange(updatedFiles);

            // Create previews
            const newPreviews = newFiles.map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        if (onFilesChange) onFilesChange(updatedFiles);

        setPreviews(prev => {
            URL.revokeObjectURL(prev[index]);
            return prev.filter((_, i) => i !== index);
        });
    };

    return (
        <div className="flex flex-wrap gap-4 mb-2">
            {previews.map((src, idx) => (
                <div key={idx} className="relative w-24 h-24 border rounded overflow-hidden">
                    <img src={src} alt="Preview" className="w-full h-full object-cover" />
                    <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl hover:bg-red-600 transition-colors"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
            ))}
            <label className="w-24 h-24 border-2 border-dashed border-slate-300 rounded flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                <Upload className="w-6 h-6 text-slate-400" />
                <span className="text-xs text-slate-500">Add Photo</span>
                <input
                    type="file"
                    name={name}
                    className="hidden"
                    multiple={multiple}
                    accept="image/*"
                    onChange={handleFileChange}
                />
            </label>
        </div>
    );
}
