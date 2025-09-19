
import React from 'react';

// FIX: Changed JSX.Element to React.ReactNode to fix "Cannot find namespace 'JSX'" error.
const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-base-200 p-6 rounded-lg border border-base-300 flex flex-col items-center text-center">
        <div className="text-brand-secondary mb-3">{icon}</div>
        <h3 className="font-bold text-lg mb-2 text-content-primary">{title}</h3>
        <p className="text-content-secondary text-sm">{description}</p>
    </div>
);

export const IntroContent: React.FC = () => {
  return (
    <div className="text-center p-4">
      <h2 className="text-3xl font-extrabold text-content-primary mb-4">Welcome to the AI Software Plan Generator</h2>
      <p className="text-lg text-content-secondary mb-8 max-w-2xl mx-auto">
        Your personal AI architect for MERN stack projects. Describe your vision, and receive a comprehensive, actionable development plan in seconds.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
          title="Instant Architecture"
          description="Get a complete MERN stack plan, from environment setup to deployment strategy, tailored to your idea."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          title="Best Practices"
          description="The generated plan incorporates industry best practices for coding standards, security, and performance."
        />
        <FeatureCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          title="Accelerate Development"
          description="Save hours of planning and jumpstart your project with a clear, structured, and professional roadmap."
        />
      </div>
    </div>
  );
};
