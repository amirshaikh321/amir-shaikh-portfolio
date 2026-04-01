/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Section = 'me' | 'experience' | 'projects' | 'skills' | 'contact';

export interface Project {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  category: string;
  status?: string;
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  bullets: string[];
  color: 'primary' | 'secondary';
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  result: string;
  resultLabel: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  icon: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}
