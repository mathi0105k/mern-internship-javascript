// 1. Custom ValidationError class extending built-in Error
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

// 2. Validate intern registration object with try / catch / finally
function validateInternProfile(profile) {
  try {
    if (!profile.name || profile.name.trim().length < 3) {
      throw new ValidationError("Name must be at least 3 characters long.", "name");
    }
    if (typeof profile.stipend !== "number" || profile.stipend < 0) {
      throw new ValidationError("Stipend amount in ₹ must be a positive number.", "stipend");
    }
    if (!profile.github || !/^[a-zA-Z0-9-]+$/.test(profile.github)) {
      throw new ValidationError("Invalid GitHub username format.", "github");
    }

    console.log(`Profile verified for ${profile.name} (Stipend: ₹${profile.stipend})`);
  } catch (err) {
    if (err instanceof ValidationError) {
      console.error(`[${err.name}] Field "${err.field}": ${err.message}`);
    } else {
      console.error("Unexpected Error:", err.message);
    }
  } finally {
    console.log("Validation check completed.\n");
  }
}

validateInternProfile({
  name: "Mathivana M A",
  stipend: 15000,
  github: "mathi0105k"
});

validateInternProfile({
  name: "Ma",
  stipend: -500,
  github: "mathi0105k!"
});

// 3. Safe JSON parser utility
function safeJsonParse(jsonString) {
  try {
    return { ok: true, data: JSON.parse(jsonString) };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

console.log("Valid JSON:", safeJsonParse('{"college":"Sri Sairam Engineering College","currency":"₹"}'));
console.log("Broken JSON:", safeJsonParse("{invalidJson: true}"));