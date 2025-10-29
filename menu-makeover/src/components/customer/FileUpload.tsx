'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/Button';

interface FileUploadProps {
  onFileSelected: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelected }) => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setError('');

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.file.size > 5 * 1024 * 1024) {
          setError('File is too large. Maximum size is 5MB.');
        } else {
          setError('Invalid file type. Please upload CSV, PDF, or image.');
        }
        return;
      }

      if (acceptedFiles.length > 0) {
        const selectedFile = acceptedFiles[0];
        setFile(selectedFile);
        onFileSelected(selectedFile);
      }
    },
    [onFileSelected],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    },
    maxSize: 5 * 1024 * 1024,
    multiple: false,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-colors duration-200
          ${isDragActive ? 'border-sea-green bg-sea-green/5' : 'border-ash-gray/60'}
          ${error ? 'border-red-500 bg-red-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-air-force-blue/10">
            <svg className="h-8 w-8 text-air-force-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>

          {file ? (
            <div className="space-y-1">
              <div className="text-lg font-semibold text-sea-green">✓ {file.name}</div>
              <p className="text-sm text-caf-noir/60">{(file.size / 1024).toFixed(0)} KB</p>
              <Button variant="outline" size="sm">
                Change File
              </Button>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-lg font-semibold">
                {isDragActive ? 'Drop your menu here' : 'Drag & Drop or Click to Upload'}
              </p>
              <p className="text-sm text-caf-noir/60">CSV, Excel, PDF, or Image • Max 5MB</p>
              <Button size="sm">Choose File</Button>
            </div>
          )}
        </div>
      </div>

      {error && <p className="text-sm text-red-500">⚠️ {error}</p>}

      <div className="flex gap-4 text-sm text-caf-noir/70">
        <a href="/csv-template.csv" className="underline decoration-dotted underline-offset-2 hover:text-sea-green">
          Download CSV Template
        </a>
        <a href="/help" className="underline decoration-dotted underline-offset-2 hover:text-sea-green">
          Need Help?
        </a>
      </div>
    </div>
  );
};
