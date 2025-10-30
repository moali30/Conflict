import React, { useCallback, useState } from 'react';
import type { ConflictMatrix } from '../types';

declare const XLSX: any;

interface FileUploadProps {
  onProcess: (subjects: string[], matrix: ConflictMatrix, fileName: string) => void;
  onError: (message: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onProcess, onError }) => {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file) {
        onError("لم يتم اختيار أي ملف.");
        return;
    }
    if (!file.name.endsWith('.xlsx')) {
        onError("الرجاء رفع ملف بصيغة .xlsx فقط.");
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json: (string | number)[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        if (json.length < 2) {
          throw new Error("الملف فارغ أو يحتوي على صف واحد فقط.");
        }
        
        const headers = json[0].slice(1).map(String);
        const rowHeaders = json.slice(1).map(row => String(row[0]));

        if (headers.length !== rowHeaders.length || !headers.every((h, i) => h === rowHeaders[i])) {
            throw new Error("يجب أن تكون المواد في الصفوف والأعمدة متطابقة.");
        }

        const matrix: ConflictMatrix = {};
        headers.forEach(subject => {
            matrix[subject] = {};
        });

        for (let i = 1; i < json.length; i++) {
          const rowSubject = String(json[i][0]);
          for (let j = 1; j < json[i].length; j++) {
            const colSubject = String(json[0][j]);
            const cellValue = String(json[i][j]).trim().toLowerCase();
            
            if (cellValue !== 'نعم' && cellValue !== 'لا') {
                throw new Error(`قيمة غير صالحة '${json[i][j]}' في الخلية (${rowSubject}, ${colSubject}). يجب أن تكون 'نعم' أو 'لا'.`);
            }
            matrix[rowSubject][colSubject] = cellValue === 'نعم';
          }
        }
        
        onProcess(headers, matrix, file.name);

      } catch (error) {
        if (error instanceof Error) {
            onError(`فشل في معالجة الملف: ${error.message}`);
        } else {
            onError("حدث خطأ غير متوقع أثناء معالجة الملف.");
        }
      }
    };
    reader.onerror = () => {
        onError("فشل في قراءة الملف.");
    };
    reader.readAsBinaryString(file);
  }, [onProcess, onError]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      processFile(event.target.files[0]);
    }
  };
  
  const handleDragOver = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      processFile(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  }, [processFile]);

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold mb-4 text-gray-100">ابدأ برفع ملف Excel</h2>
      <p className="text-gray-400 mb-6">
        ارفع ملف (.xlsx) يحتوي على مصفوفة التعارض بين المواد الدراسية.
      </p>
      <label
        htmlFor="file-upload"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative block w-full rounded-lg border-2 border-dashed border-gray-500 p-12 text-center hover:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800 cursor-pointer transition-colors duration-300 ${isDragging ? 'border-cyan-400 bg-gray-700' : ''}`}
      >
        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="mt-2 block text-sm font-medium text-gray-300">
          اسحب وأفلت ملف .xlsx هنا، أو انقر للاختيار
        </span>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".xlsx" onChange={handleFileChange} />
      </label>
    </div>
  );
};

export default FileUpload;
