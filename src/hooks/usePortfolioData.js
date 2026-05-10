import { useEffect, useState } from "react";
import api from "../utils/api";

// TODO: Update these defaults — they render when the API is unreachable.
export const DEFAULT_PROFILE = {
  name: "Rishi Kumar",
  bio: "BTech CSE (AIML) student at Parul Institute of Engineering and Technology, Vadodara. I love building full stack web applications, Flutter mobile apps, and diving into AI/ML concepts. Currently learning and building something new every week.",
  year: 2,
  photo_url: "",
  github: "https://github.com/rishigop763123-tech",
  linkedin: "https://www.linkedin.com/in/rishi-kumar-aba332375",
  email: "rishiroy763123@gmail.com",
};

export const DEFAULT_EDUCATION = [
  {
    id: "default-btech",
    institution: "Parul Institute of Engineering and Technology",
    degree: "BTech CSE (AIML)",
    start_year: 2024,
    end_year: 2028,
    grade: "In Progress",
    status: "In Progress",
    order: 1,
  },
  {
    id: "default-12",
    institution: "Higher Secondary (12th)",
    degree: "Class XII — Science",
    start_year: 2022,
    end_year: 2024,
    grade: "Update from admin panel",
    status: "Completed",
    order: 2,
  },
  {
    id: "default-10",
    institution: "Secondary (10th)",
    degree: "Class X",
    start_year: 2020,
    end_year: 2022,
    grade: "Update from admin panel",
    status: "Completed",
    order: 3,
  },
];

export default function usePortfolioData() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState([]);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingEducation, setLoadingEducation] = useState(true);

  useEffect(() => {
    let mounted = true;

    api
      .get("/api/profile")
      .then(({ data }) => mounted && data && setProfile({ ...DEFAULT_PROFILE, ...data }))
      .catch(() => {})
      .finally(() => mounted && setLoadingProfile(false));

    api
      .get("/api/projects")
      .then(({ data }) => mounted && Array.isArray(data) && setProjects(data))
      .catch(() => {})
      .finally(() => mounted && setLoadingProjects(false));

    api
      .get("/api/education")
      .then(({ data }) => {
        if (mounted && Array.isArray(data) && data.length > 0) setEducation(data);
      })
      .catch(() => {})
      .finally(() => mounted && setLoadingEducation(false));

    return () => {
      mounted = false;
    };
  }, []);

  return {
    profile,
    projects,
    education,
    loadingProfile,
    loadingProjects,
    loadingEducation,
  };
}
