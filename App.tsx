
import React, { useState, useCallback } from 'react';
import { generateSoftwarePlan } from './services/geminiService';
import type { SoftwarePlan, PlanSectionContent } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { PlanSection } from './components/PlanSection';
import { IntroContent } from './components/IntroContent';

const App: React.FC = () => {
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [plan, setPlan] = useState<SoftwarePlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = useCallback(async () => {
    if (!projectDescription.trim()) {
      setError('Please enter a project description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setPlan(null);

    try {
      const result = await generateSoftwarePlan(projectDescription);
      setPlan(result);
    } catch (err) {
      setError(err instanceof Error ? `Failed to generate plan: ${err.message}` : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [projectDescription]);
  
  // FIX: Cast the result of Object.entries to correctly type `value` in the map below, which was being inferred as `unknown`.
  const planSections = plan ? Object.entries(plan) as [string, PlanSectionContent][] : [];

  return (
    <div className="min-h-screen bg-base-100 text-content-primary flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-base-200 p-6 rounded-xl shadow-lg border border-base-300">
            <h2 className="text-2xl font-bold mb-4 text-center text-brand-secondary">Describe Your Project</h2>
            <p className="text-content-secondary mb-6 text-center">
              Enter a description of your application idea. The more detail you provide, the better the generated plan will be.
            </p>
            <textarea
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="e.g., A social media app for pet owners to share photos and schedule playdates."
              className="w-full h-32 p-3 bg-base-100 border border-base-300 rounded-lg focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200 text-content-primary resize-y"
              disabled={isLoading}
            />
            <button
              onClick={handleGeneratePlan}
              disabled={isLoading}
              className="mt-4 w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader />
                  <span className="ml-2">Generating Plan...</span>
                </>
              ) : (
                'Generate Software Plan'
              )}
            </button>
          </div>

          <div className="mt-10">
            {error && (
              <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            {plan ? (
              <div className="space-y-6">
                 {planSections.map(([key, value]) => (
                    <PlanSection key={key} title={value.title} content={value.details} />
                ))}
              </div>
            ) : !isLoading && !error && (
                <IntroContent />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
