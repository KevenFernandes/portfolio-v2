// Type Profile Data
export type ProfileTypes = {
  name: string;
  image: string;
  mainSkills: string[];
  role: string;
};

type ProjectTypes = {
  name: string;
  description: string;
  tools: string[];
  link: string;
};

type EducationsTypes = {
  institution: string;
  type: string;
  name: string;
  data: string;
};

type ExperienceTypes = {
  company: string;
  path_img: string;
  position: string;
  responsibility: string[];
  skills: string[];
  perioed: string;
  type: string;
};

// Type About Data
export type AboutTypes = {
  description: string;
  skills: string[];
  educations: EducationsTypes[];
};

// Type All Data
export type DataUser = {
  profile: ProfileTypes;
  about: AboutTypes;
  experiencies: ExperienceTypes[];
  projects: ProjectTypes[];
};
