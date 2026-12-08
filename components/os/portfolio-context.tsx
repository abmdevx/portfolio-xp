"use client";

import { createContext, useContext } from "react";

import type { Project } from "@/data/projects";

const ProjectsContext = createContext<Project[]>([]);

export const ProjectsProvider = ProjectsContext.Provider;
export const useProjects = () => useContext(ProjectsContext);
