import { jobs } from "../data/jobs";

export const jobService = {
  getJobs: async () => {
    return jobs;
  },
};