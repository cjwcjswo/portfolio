export interface Contact {
  email: string;
  phone: string;
}

export interface Channels {
  github: string;
  blog: string;
  portfolio: string;
}

export interface Profile {
  name: string;
  engName: string;
  title: string;
  contact: Contact;
  channels: Channels;
}

export interface Introduction {
  catchphrase: string;
  description: string[];
}

export interface DetailItem {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  role: string;
  period: string;
  description: string;
  details: DetailItem[];
}

export interface WorkExperience {
  company: string;
  period: string;
  projects: Project[];
}

export interface OpenSource {
  name: string;
  link: string;
  description: string;
  details: string[];
}

export interface Skills {
  Languages: string[];
  Database: string[];
  DevOps: string[];
  Collaboration: string[];
}

export interface Education {
  name: string;
  major: string;
  period: string;
  status: string;
}

export interface OtherExperience {
  name: string;
  description: string;
  period: string;
}

export interface Resume {
  profile: Profile;
  introduction: Introduction;
  workExperience: WorkExperience[];
  openSource: OpenSource;
  skills: Skills;
  education: Education[];
  otherExperience: OtherExperience[];
}

