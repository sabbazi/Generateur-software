
import React from 'react';
import type { PlanSectionContent } from '../types';

interface PlanSectionProps {
  title: string;
  content: PlanSectionContent['details'];
}

const renderContent = (details: PlanSectionContent['details']) => {
  if (Array.isArray(details)) {
    return (
      <ul className="list-disc list-inside space-y-2 text-content-secondary">
        {details.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    );
  }
  
  if (typeof details === 'object' && details !== null) {
    return (
      <div className="space-y-4">
        {Object.entries(details).map(([subTitle, subDetails]) => (
          <div key={subTitle}>
            <h4 className="font-semibold text-lg text-content-primary capitalize">
              {subTitle.replace(/([A-Z])/g, ' $1').trim()}
            </h4>
            {Array.isArray(subDetails) && (
              <ul className="list-disc list-inside space-y-2 mt-2 pl-4 text-content-secondary">
                {subDetails.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    );
  }
  
  return null;
};

export const PlanSection: React.FC<PlanSectionProps> = ({ title, content }) => {
  return (
    <div className="bg-base-200 p-6 rounded-xl shadow-lg border border-base-300 transition-all hover:shadow-2xl hover:border-brand-secondary">
      <h3 className="text-2xl font-bold mb-4 text-brand-secondary border-b-2 border-base-300 pb-2">{title}</h3>
      <div className="prose prose-invert max-w-none">
        {renderContent(content)}
      </div>
    </div>
  );
};
