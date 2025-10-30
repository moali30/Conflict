import React, { useState, useCallback } from 'react';
import { ConflictMatrix } from './types';
import FileUpload from './components/FileUpload';
import AnalysisView from './components/AnalysisView';

const App: React.FC = () => {
  const [subjects, setSubjects] = useState<string[]>([]);
  const [matrix, setMatrix] = useState<ConflictMatrix | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileLoaded, setFileLoaded] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');

  const handleFileProcess = useCallback((subjects: string[], matrix: ConflictMatrix, name: string) => {
    setSubjects(subjects);
    setMatrix(matrix);
    setFileName(name);
    setFileLoaded(true);
    setError(null);
  }, []);

  const handleReset = () => {
    setSubjects([]);
    setMatrix(null);
    setFileLoaded(false);
    setFileName('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400">
          🧩 Matrix Conflict Analyzer
        </h1>
        <p className="text-lg sm:text-xl text-gray-400 mt-2">
          فحص التعارض بين المواد الدراسية
        </p>
      </header>

      <main className="w-full max-w-5xl bg-gray-800 rounded-xl shadow-2xl shadow-cyan-500/10 p-6 sm:p-8">
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative mb-6" role="alert">
            <strong className="font-bold">خطأ: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!fileLoaded ? (
          <FileUpload onProcess={handleFileProcess} onError={setError} />
        ) : (
          <AnalysisView 
            subjects={subjects} 
            matrix={matrix!} 
            fileName={fileName}
            onReset={handleReset}
          />
        )}
      </main>
       <footer className="mt-8 text-gray-500 text-sm">
        <p>
          تم التطوير بواسطة مهندس واجهة أمامية متخصص في React و Gemini API
        </p>
      </footer>
    </div>
  );
};

export default App;
