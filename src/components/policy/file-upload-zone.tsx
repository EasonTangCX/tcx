'use client';

import { useState, useRef } from 'react';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import type { PolicyDocument } from '@/types';

interface FileUploadZoneProps {
  onUpload: (files: File[]) => Promise<PolicyDocument[]>;
  onExtract: (docId: number) => Promise<void>;
}

export default function FileUploadZone({ onUpload, onExtract }: FileUploadZoneProps) {
  const [files, setFiles] = useState<Array<{ file: File; doc?: PolicyDocument; extracting?: boolean }>>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (fileList: FileList) => {
    const newFiles = Array.from(fileList).filter(
      f => ['.pdf', '.doc', '.docx', '.txt'].some(ext => f.name.toLowerCase().endsWith(ext))
    );
    if (newFiles.length === 0) return;
    const entries = newFiles.map(file => ({ file }));
    setFiles(prev => [...prev, ...entries]);
    const docs = await onUpload(newFiles);
    setFiles(prev => prev.map((entry, i) => {
      const updatedDocs = docs.slice(i, i + 1);
      return updatedDocs.length > 0 ? { ...entry, doc: updatedDocs[0] } : entry;
    }));
  };

  const handleExtract = async (entry: { file: File; doc?: PolicyDocument; extracting?: boolean }) => {
    if (!entry.doc || entry.extracting) return;
    setFiles(prev => prev.map(f => f.doc?.id === entry.doc!.id ? { ...f, extracting: true } : f));
    try { await onExtract(entry.doc.id); } finally {
      setFiles(prev => prev.map(f => f.doc?.id === entry.doc!.id ? { ...f, extracting: false } : f));
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${dragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400'}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
      >
        <input ref={inputRef} type="file" className="hidden" multiple accept=".pdf,.doc,.docx,.txt"
          onChange={e => e.target.files && handleFiles(e.target.files)} />
        <Upload className="w-12 h-12 mx-auto text-slate-400 mb-4" />
        <p className="text-lg font-medium text-slate-700">点击上传政策文件</p>
        <p className="text-sm text-slate-500 mt-1">支持 PDF、Word、TXT 格式</p>
      </div>
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((entry, index) => (
            <div key={index} className="flex items-center justify-between bg-white border rounded-lg p-3">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm font-medium text-slate-700">{entry.file.name}</p>
                  <p className="text-xs text-slate-400">{(entry.file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {entry.doc && (
                  <button onClick={(e) => { e.stopPropagation(); handleExtract(entry); }}
                    disabled={entry.extracting}
                    className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 disabled:opacity-50">
                    {entry.extracting ? <span className="flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" />萃取中</span> : 'AI萃取'}
                  </button>
                )}
                <button onClick={(e) => { e.stopPropagation(); removeFile(index); }} className="text-slate-400 hover:text-red-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
