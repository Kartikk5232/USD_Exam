export const users = {
  volunteer: {
    id: "v1",
    name: "Alex Doe",
    role: "volunteer",
    skills: ["Web Development", "Graphic Design"],
    location: "New York, NY",
    bio: "Passionate about using tech for good.",
    avatar: "https://i.pravatar.cc/150?u=v1",
    applications: ["o1", "o3"],
  },
  ngo: {
    id: "n1",
    name: "Green Earth Initiative",
    role: "ngo",
    description: "Dedicated to local environmental cleanup and education.",
    location: "New York, NY",
    avatar: "https://i.pravatar.cc/150?u=n1",
  }
};

export const opportunities = [
  {
    id: "o1",
    ngoId: "n1",
    ngoName: "Green Earth Initiative",
    title: "Website Redesign",
    description: "We need an experienced web developer to revamp our landing page to attract more donors.",
    skillsRequired: ["Web Development", "React", "CSS"],
    location: "Remote",
    date: "Flexible",
    status: "open",
  },
  {
    id: "o2",
    ngoId: "n2",
    ngoName: "Community Builders",
    title: "Social Media Campaign",
    description: "Help us design graphics for our upcoming fundraising event.",
    skillsRequired: ["Graphic Design", "Social Media"],
    location: "Remote",
    date: "Nov 15, 2026",
    status: "open",
  },
  {
    id: "o3",
    ngoId: "n1",
    ngoName: "Green Earth Initiative",
    title: "Park Cleanup Volunteer Coordination",
    description: "Looking for someone to manage volunteer check-ins at Central Park this weekend.",
    skillsRequired: ["Organization", "Communication"],
    location: "New York, NY",
    date: "Oct 30, 2026",
    status: "open",
  }
];
