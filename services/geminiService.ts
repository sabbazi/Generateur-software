
import { GoogleGenAI, Type } from "@google/genai";
import type { SoftwarePlan } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const planSchema = {
  type: Type.OBJECT,
  properties: {
    developmentEnvironmentSetup: {
      type: Type.OBJECT,
      description: "Details about setting up the development environment.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            toolSelection: { type: Type.ARRAY, items: { type: Type.STRING } },
            environmentConfiguration: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    projectStructure: {
      type: Type.OBJECT,
      description: "Recommended file and folder structure for the project.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            backend: { type: Type.ARRAY, items: { type: Type.STRING } },
            frontend: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    codeWritingStandards: {
      type: Type.OBJECT,
      description: "Best practices and standards for writing code.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            codingConventions: { type: Type.ARRAY, items: { type: Type.STRING } },
            modularization: { type: Type.ARRAY, items: { type: Type.STRING } },
            errorHandling: { type: Type.ARRAY, items: { type: Type.STRING } },
            security: { type: Type.ARRAY, items: { type: Type.STRING } },
            performanceOptimization: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    testing: {
      type: Type.OBJECT,
      description: "Strategy for testing the application.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            unitTesting: { type: Type.ARRAY, items: { type: Type.STRING } },
            integrationTesting: { type: Type.ARRAY, items: { type: Type.STRING } },
            endToEndTesting: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    documentation: {
        type: Type.OBJECT,
        description: "Guidelines for documenting the code and project.",
        properties: {
            title: { type: Type.STRING },
            details: {
              type: Type.OBJECT,
              properties: {
                  codeComments: { type: Type.ARRAY, items: { type: Type.STRING } },
                  apiDocumentation: { type: Type.ARRAY, items: { type: Type.STRING } },
                  readme: { type: Type.ARRAY, items: { type: Type.STRING } },
              }
            }
        }
    },
    versionControl: {
      type: Type.OBJECT,
      description: "Workflow for using Git and GitHub.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            branchingStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
            commitMessages: { type: Type.ARRAY, items: { type: Type.STRING } },
            pullRequests: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    deployment: {
      type: Type.OBJECT,
      description: "Plan for deploying the application.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            backend: { type: Type.ARRAY, items: { type: Type.STRING } },
            frontend: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    maintenanceAndMonitoring: {
      type: Type.OBJECT,
      description: "Strategy for long-term maintenance and monitoring.",
      properties: {
        title: { type: Type.STRING },
        details: {
          type: Type.OBJECT,
          properties: {
            logging: { type: Type.ARRAY, items: { type: Type.STRING } },
            monitoring: { type: Type.ARRAY, items: { type: Type.STRING } },
            regularUpdates: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
  },
  required: [
    'developmentEnvironmentSetup', 'projectStructure', 'codeWritingStandards', 
    'testing', 'documentation', 'versionControl', 'deployment', 'maintenanceAndMonitoring'
  ],
};


export const generateSoftwarePlan = async (projectDescription: string): Promise<SoftwarePlan> => {
  const prompt = `
    Act as a senior software architect. Based on the following project description, create a detailed software development plan for a MERN (MongoDB, Express.js, React, Node.js) stack application. The plan should be comprehensive and practical for a development team.

    Project Description: "${projectDescription}"

    Generate the plan following the provided JSON schema. Ensure each section is filled with relevant, project-specific advice and recommendations.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: planSchema,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedPlan = JSON.parse(jsonText);

    return parsedPlan as SoftwarePlan;

  } catch (error) {
    console.error("Error generating software plan:", error);
    throw new Error("Failed to communicate with the AI model. Please check your API key and network connection.");
  }
};
