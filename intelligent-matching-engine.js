// AI-powered skill matching algorithm

class SkillMatcher {
    constructor(jobRequirements, candidateSkills) {
        this.jobRequirements = jobRequirements;
        this.candidateSkills = candidateSkills;
    }

    match() {
        const matches = this.jobRequirements.filter(requirement => 
            this.candidateSkills.includes(requirement)
        );

        return matches.length > 0 ? `Matched Skills: ${matches.join(', ')}` : 'No matching skills found.';
    }
}

// Example usage
const jobReq = ['JavaScript', 'Python', 'AI'];
const candidateSkills = ['Python', 'Node.js', 'JavaScript'];
const matcher = new SkillMatcher(jobReq, candidateSkills);
console.log(matcher.match()); // Output: Matched Skills: JavaScript, Python
