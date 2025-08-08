import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileDropZone = ({ onFilesSelected, acceptedFiles = [], maxSize = 10 }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev + 1);
    if (e?.dataTransfer?.items && e?.dataTransfer?.items?.length > 0) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev - 1);
    if (dragCounter === 1) {
      setIsDragOver(false);
    }
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragOver(false);
    setDragCounter(0);

    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files?.filter(file => {
      const isValidType = acceptedFiles?.some(type => 
        file?.name?.toLowerCase()?.endsWith(type?.toLowerCase())
      );
      const isValidSize = file?.size <= maxSize * 1024 * 1024;
      return isValidType && isValidSize;
    });

    if (validFiles?.length > 0) {
      onFilesSelected(validFiles);
    }
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
          isDragOver
            ? 'border-primary bg-primary/5 scale-[1.02]'
            : 'border-border hover:border-primary/50 hover:bg-muted/30'
        }`}
        style={{ height: '300px' }}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedFiles?.map(type => `.${type}`)?.join(',')}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className={`p-4 rounded-full transition-colors ${
            isDragOver ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}>
            <Icon name="Upload" size={32} />
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-text-primary">
              {isDragOver ? 'Drop files here' : 'Upload Review Dataset'}
            </h3>
            <p className="text-sm text-text-secondary">
              Drag and drop your files here, or click to browse
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 text-xs text-text-secondary">
            {acceptedFiles?.map((type, index) => (
              <span key={type} className="px-2 py-1 bg-muted rounded">
                .{type?.toUpperCase()}
                {index < acceptedFiles?.length - 1 && ','}
              </span>
            ))}
          </div>

          <p className="text-xs text-text-secondary">
            Maximum file size: {maxSize}MB
          </p>
        </div>

        {isDragOver && (
          <div className="absolute inset-0 bg-primary/10 rounded-lg flex items-center justify-center">
            <div className="text-primary font-medium">
              <Icon name="Download" size={24} className="mx-auto mb-2" />
              Release to upload
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 text-center">
        <Button
          variant="outline"
          onClick={openFileDialog}
          iconName="FolderOpen"
          iconPosition="left"
        >
          Browse Files
        </Button>
      </div>
    </div>
  );
};

export default FileDropZone;