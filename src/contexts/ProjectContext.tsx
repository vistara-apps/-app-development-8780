import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Project {
  projectId: string;
  founderId: string;
  tokenName: string;
  tokenSymbol: string;
  tokenSupply: number;
  contractAddress?: string;
  chain: string;
  status: 'pending' | 'deployed' | 'failed';
  createdAt: Date;
}

interface ProjectContextType {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  removeProject: (projectId: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);

  const addProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(project => 
      project.projectId === projectId ? { ...project, ...updates } : project
    ));
  };

  const removeProject = (projectId: string) => {
    setProjects(prev => prev.filter(project => project.projectId !== projectId));
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      addProject,
      updateProject,
      removeProject,
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
}