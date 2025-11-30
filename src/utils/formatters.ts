interface WorkExperience {
  position: string;
  company: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  order?: number;
}

interface Education {
  degree: string;
  field_of_study?: string;
  institution: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  order?: number;
}

interface Skill {
  name: string;
  category?: string;
  proficiency?: string;
  order?: number;
}

export const formatWorkExperiences = (experiences: WorkExperience[]): string => {
  if (!experiences.length) return "No work experience available.";
  
  return experiences
    .sort((a, b) => (b.order || 0) - (a.order || 0))
    .map(exp => {
      let output = `## ${exp.position} at ${exp.company}`;
      if (exp.start_date || exp.end_date) {
        output += `\n${exp.start_date || ''} - ${exp.end_date || ''}`;
      }
      if (exp.description) {
        output += `\n\n${exp.description}`;
      }
      return output;
    })
    .join("\n\n");
};

export const formatEducation = (education: Education[]): string => {
  if (!education.length) return "No education information available.";
  
  return education
    .sort((a, b) => (b.order || 0) - (a.order || 0))
    .map(edu => {
      let output = `${edu.degree}`;
      if (edu.field_of_study) output += ` in ${edu.field_of_study}`;
      output += `\n ## ${edu.institution}`;
      if (edu.start_date || edu.end_date) {
        output += `\n${edu.start_date || ''} - ${edu.end_date || ''}`;
      }
      if (edu.description) output += `\n${edu.description}`;
      return output;
    })
    .join("\n\n");
};

export const formatSkills = (skills: Skill[]): string => {
  if (!skills.length) return "No skills available.";
  
  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.category || "other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryLabels = {
    programming: "Programming Languages",
    framework: "Frameworks & Libraries",
    tool: "Tools & Technologies",
    language: "Languages",
    soft_skill: "Soft Skills",
    other: "Other Skills"
  };

  return Object.entries(skillsByCategory)
    .map(([category, categorySkills]) => {
      const sortedSkills = categorySkills.sort((a, b) => (b.order || 0) - (a.order || 0));
      const skillList = sortedSkills.map(s => {
        const proficiency = s.proficiency ? ` (${s.proficiency})` : '';
        return `  - ${s.name}${proficiency}`;
      }).join('\n');
      return `## ${categoryLabels[category as keyof typeof categoryLabels] || category}:\n${skillList}`;
    })
    .join('\n\n');
};