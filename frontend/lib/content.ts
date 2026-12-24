import type { Group, Project } from "@/types/content";
import about from "@/data/about.json";
import awards from "@/data/awards.json";
import certificates from "@/data/certificates.json";
import journey from "@/data/journey.json";
import projects from "@/data/projects.json";
import services from "@/data/services.json";

/** Pages depend on this contract, not on where the data lives. */
export interface ContentSource {
  projects(): Promise<Project[]>;
  groups(name: "about" | "awards" | "journey" | "services"): Promise<Group[]>;
  certificates(): Promise<string[]>;
}

const localJson: ContentSource = {
  projects: async () => projects,
  groups: async (name) => ({ about, awards, journey, services })[name],
  certificates: async () => certificates,
};

// To move to a CMS or API, write another ContentSource and swap it here.
export const content: ContentSource = localJson;
