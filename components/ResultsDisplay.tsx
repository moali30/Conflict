import React from 'react';
import type { ConflictMatrix } from '../types';

interface ResultsDisplayProps {
  allSubjects: string[];
  selectedSubjects: string[];
  matrix: ConflictMatrix;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ allSubjects, selectedSubjects, matrix }) => {
  if (selectedSubjects.length === 0) {
    return (
      <div className="text-center p-8 bg-gray-700/50 rounded-lg">
        <p className="text-gray-400">الرجاء اختيار مادة واحدة على الأقل لعرض تحليل التعارض.</p>
      </div>
    );
  }

  // Single subject analysis
  if (selectedSubjects.length === 1) {
    const subject = selectedSubjects[0];
    const conflicting: string[] = [];
    const nonConflicting: string[] = [];

    allSubjects.forEach(otherSubject => {
      if (subject !== otherSubject) {
        if (matrix[subject] && matrix[subject][otherSubject]) {
          conflicting.push(otherSubject);
        } else {
          nonConflicting.push(otherSubject);
        }
      }
    });

    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-center text-gray-100">
          تحليل التعارض للمادة: <span className="text-cyan-400">{subject}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-red-300 mb-3">
              <span className="inline-block mr-2 text-xl">❌</span> مواد متعارضة ({conflicting.length})
            </h4>
            <ul className="list-disc list-inside text-red-200 space-y-1">
              {conflicting.length > 0 ? conflicting.map(s => <li key={s}>{s}</li>) : <li className="list-none">لا يوجد</li>}
            </ul>
          </div>
          <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-green-300 mb-3">
              <span className="inline-block mr-2 text-xl">✅</span> مواد غير متعارضة ({nonConflicting.length})
            </h4>
            <ul className="list-disc list-inside text-green-200 space-y-1">
              {nonConflicting.length > 0 ? nonConflicting.map(s => <li key={s}>{s}</li>) : <li className="list-none">لا يوجد</li>}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Multiple subjects analysis
  if (selectedSubjects.length > 1) {
    const conflictingPairs: { s1: string, s2: string }[] = [];
    for (let i = 0; i < selectedSubjects.length; i++) {
      for (let j = i + 1; j < selectedSubjects.length; j++) {
        const s1 = selectedSubjects[i];
        const s2 = selectedSubjects[j];
        if (matrix[s1] && matrix[s1][s2]) {
          conflictingPairs.push({ s1, s2 });
        }
      }
    }

    return (
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-center text-gray-100">
          تحليل التعارض بين المواد المختارة
        </h3>
        <div className="p-6 bg-gray-700 rounded-lg">
          {conflictingPairs.length === 0 ? (
            <p className="text-center text-lg text-green-300">
              <span className="inline-block mr-2 text-2xl">✅</span>
              لا يوجد أي تعارض بين المواد المختارة.
            </p>
          ) : (
            <div>
              <p className="text-center text-lg text-red-300 mb-4">
                <span className="inline-block mr-2 text-2xl">❌</span>
                يوجد تعارض بين المواد التالية:
              </p>
              <ul className="max-w-md mx-auto list-disc list-inside text-red-200 space-y-2 text-center">
                {conflictingPairs.map(pair => (
                  <li key={`${pair.s1}-${pair.s2}`}>
                    <span className="font-semibold">{pair.s1}</span> و <span className="font-semibold">{pair.s2}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default ResultsDisplay;
