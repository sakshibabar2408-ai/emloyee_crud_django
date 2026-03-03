// intelligent-matching-system.js

class IntelligentMatchingSystem {
    constructor(data) {
        this.data = data; // Array of employee profiles
    }

    // AI-powered algorithm to match employees with jobs
    matchEmployees(jobCriteria) {
        return this.data.filter(profile => this.isMatch(profile, jobCriteria));
    }

    // Method to check if a profile matches the job criteria
    isMatch(profile, jobCriteria) {
        // Example matching logic: check skills and experience
        const skillsMatch = jobCriteria.requiredSkills.every(skill => profile.skills.includes(skill));
        const experienceMatch = profile.experience >= jobCriteria.minExperience;
        return skillsMatch && experienceMatch;
    }
}

// Sample usage of the IntelligentMatchingSystem
const employeeProfiles = [
    { name: 'John Doe', skills: ['JavaScript', 'React'], experience: 5 },
    { name: 'Jane Smith', skills: ['Python', 'Django'], experience: 3 },
];

const jobCriteria = { requiredSkills: ['JavaScript'], minExperience: 4 };
const matchingSystem = new IntelligentMatchingSystem(employeeProfiles);
const matches = matchingSystem.matchEmployees(jobCriteria);
console.log(matches); // Output matched profiles
