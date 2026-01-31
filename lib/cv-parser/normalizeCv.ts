import { CvJson } from "../types/cv.types";

export function normalizeCv(rawText: string): CvJson {
  return {
    identity: extractIdentity(rawText),
    skills: extractSkills(rawText),
    experience: extractExperience(rawText),
    education: extractEducation(rawText),
    summary: extractSummary(rawText)
  };
}

function extractIdentity(text: string) {
  const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/;
  const phoneRegex = /[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}/;
  
  const email = text.match(emailRegex)?.[0] || "";
  const phone = text.match(phoneRegex)?.[0] || "";
  const lines = text.split('\n').filter(l => l.trim());
  const name = lines[0]?.trim() || "";
  
  return { name, email, phone, title: "", location: "" };
}

function extractSkills(text: string): string[] {
  const skillsSection = extractSection(text, ['compétences', 'skills']);
  if (!skillsSection) return [];
  
  const skills = skillsSection
    .split(/[,\n•\-]/)
    .map(s => s.trim())
    .filter(s => s.length > 2 && s.length < 50);
  
  return [...new Set(skills)];
}

function extractExperience(text: string) {
  const expSection = extractSection(text, ['expérience', 'experience']);
  if (!expSection) return [];
  
  const entries = expSection.split(/\n\n+/);
  
  return entries.slice(0, 5).map(entry => {
    const lines = entry.split('\n').filter(l => l.trim());
    return {
      company: lines[0] || "",
      role: lines[1] || "",
      achievements: lines.slice(2, 5).filter(l => l.length > 10)
    };
  });
}

function extractEducation(text: string) {
  const eduSection = extractSection(text, ['formation', 'education']);
  if (!eduSection) return [];
  
  const entries = eduSection.split(/\n\n+/);
  
  return entries.slice(0, 3).map(entry => {
    const lines = entry.split('\n').filter(l => l.trim());
    return {
      institution: lines[0] || "",
      degree: lines[1] || "",
      field: lines[2] || "",
      year: ""
    };
  });
}

function extractSummary(text: string): string {
  return text.slice(0, 500);
}

function extractSection(text: string, keywords: string[]): string | null {
  const lowerText = text.toLowerCase();
  
  for (const keyword of keywords) {
    const index = lowerText.indexOf(keyword);
    if (index !== -1) {
      return text.slice(index, Math.min(index + 1000, text.length));
    }
  }
  
  return null;
}
