import React, { useState } from 'react';
import { ConflictMatrix } from '../types';
import ResultsDisplay from './ResultsDisplay';

interface AnalysisViewProps {
  subjects: string[];
  matrix: ConflictMatrix;
  fileName: string;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ subjects, matrix, fileName, onReset }) => {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const handleSelectionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const options = event.target.options;
    const selected: string[] = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    setSelectedSubjects(selected);
  };
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-gray-700/50 rounded-lg">
        <div>
          <h2 className="text-xl font-semibold text-gray-100">تم تحميل الملف بنجاح</h2>
          <p className="text-sm text-cyan-400 font-mono">{fileName}</p>
        </div>
        <button
          onClick={onReset}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          رفع ملف آخر
        </button>
      </div>

      <div className="space-y-4">
        <label htmlFor="subject-selector" className="block text-lg font-medium text-gray-300">
          اختر مادة أو أكثر للتحليل
        </label>
        <p className="text-sm text-gray-400">
            لاختيار أكثر من مادة، استمر بالضغط على (Ctrl) أو (Cmd) أثناء النقر.
        </p>
        <select
          id="subject-selector"
          multiple
          value={selectedSubjects}
          onChange={handleSelectionChange}
          className="block w-full h-60 p-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:ring-cyan-500 focus:border-cyan-500"
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject} className="p-2 hover:bg-cyan-500">
              {subject}
            </option>
          ))}
        </select>
      </div>
      
      <div className="mt-6">
        <ResultsDisplay
          allSubjects={subjects}
          selectedSubjects={selectedSubjects}
          matrix={matrix}
        />
      </div>
    </div>
  );
};

export default AnalysisView;
