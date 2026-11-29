// 1. Create a student object with name, rollNo, marks array, and average() method
const student = {
  name: "Mathivana M A",
  rollNo: "IT2025042",
  marks: [88, 92, 85, 90, 95],
  average() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return Number((total / this.marks.length).toFixed(2));
  }
};

console.log(`Student: ${student.name} (${student.rollNo})`);
console.log("Average Marks:", student.average());

// 2. Destructure name, rollNo, and marks from the student object
const { name, rollNo, marks } = student;
console.log("Destructured:", { name, rollNo, marks });

// 3. Merge two objects using spread operator and override one property
const basicDetails = {
  name: "Mathivana M A",
  college: "Sri Sairam Engineering College, Chennai",
  city: "Chennai"
};

const internshipDetails = {
  role: "MERN Stack Intern",
  city: "Chennai, Tamil Nadu" // Overrides city
};

const mergedProfile = { ...basicDetails, ...internshipDetails };
console.log("Merged Profile:", mergedProfile);