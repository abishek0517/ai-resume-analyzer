import re

skills_db = [
    "python",
    "fastapi",
    "sql",
    "mysql",
    "docker",
    "aws",
    "machine learning",
    "pandas",
    "numpy",
    "react",
    "html",
    "css",
    "javascript",
    "typescript",
    "git",
    "node.js",
    "express",
    "mongodb",
    "postgresql",
    "redis",
    "kubernetes",
    "terraform",
    "ci/cd",
    "graphql",
    "rest api",
    "tailwind",
    "bootstrap",
    "jest",
    "cypress",
    "figma"
]

career_paths = {
    "Backend Developer": [
        "python",
        "fastapi",
        "sql",
        "mysql",
        "docker",
        "aws",
        "node.js",
        "express",
        "postgresql",
        "redis",
        "rest api"
    ],

    "ML Engineer": [
        "python",
        "numpy",
        "pandas",
        "machine learning",
        "aws",
        "docker",
        "sql"
    ],

    "Data Analyst": [
        "python",
        "sql",
        "pandas",
        "numpy",
        "mysql",
        "postgresql"
    ],

    "Frontend Developer": [
        "react",
        "html",
        "css",
        "javascript",
        "typescript",
        "tailwind",
        "bootstrap",
        "jest",
        "rest api",
        "git"
    ],

    "Full Stack Developer": [
        "python",
        "react",
        "html",
        "css",
        "javascript",
        "sql",
        "docker",
        "mongodb",
        "node.js",
        "express",
        "git"
    ],

    "DevOps Engineer": [
        "docker",
        "aws",
        "kubernetes",
        "terraform",
        "ci/cd",
        "python",
        "git"
    ]
}


def extract_projects(text):

    project_keywords = [
        "crosssync",
        "vatman",
        "stock",
        "resume analyzer",
        "chatbot",
        "ecommerce",
        "portfolio"
    ]

    found_projects = []

    lower_text = text.lower()

    for project in project_keywords:
        if project in lower_text:
            found_projects.append(project.title())

    return found_projects


def extract_education(text):

    education_keywords = [
        "b.e",
        "b.tech",
        "bachelor",
        "m.e",
        "m.tech",
        "master",
        "computer science",
        "information technology"
    ]

    lower_text = text.lower()

    found = []

    for item in education_keywords:
        if item in lower_text:
            found.append(item.title())

    if len(found) == 0:
        return "Not Found"

    return ", ".join(found)


def detect_experience(text):

    lower_text = text.lower()

    if "intern" in lower_text:
        return "Intern"

    if "fresher" in lower_text:
        return "Fresher"

    years = re.findall(r"(\d+)\+?\s*years", lower_text)

    if years:
        return f"{years[0]} Years Experience"

    return "Fresher"


def calculate_score_breakdown(found_skills, projects, education, experience, email, phone):

    skills_score = min(len(found_skills) * 5, 50)
    projects_score = 15 if projects else 0
    education_score = 15 if education != "Not Found" else 0
    experience_score = 10 if experience != "Fresher" else 5

    contact_score = 0

    if email != "Not Found":
        contact_score += 5

    if phone != "Not Found":
        contact_score += 5

    return {
        "Skills Match": skills_score,
        "Projects": projects_score,
        "Education": education_score,
        "Experience": experience_score,
        "Contact Info": contact_score
    }


def analyze_resume(text):

    original_text = text
    lower_text = text.lower()

    # Skills

    found_skills = []

    for skill in skills_db:
        if skill in lower_text:
            found_skills.append(skill)

    missing_skills = [
        skill
        for skill in skills_db
        if skill not in found_skills
    ]

    # Name

    lines = original_text.split("\n")

    name = "Not Found"

    for line in lines[:10]:

        line = line.strip()

        if (
            len(line) > 3
            and len(line.split()) <= 4
            and "@" not in line
            and not any(char.isdigit() for char in line)
        ):
            name = line
            break

    # Email

    email_match = re.search(
        r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",
        original_text
    )

    email = email_match.group() if email_match else "Not Found"

    # Phone

    phone_match = re.search(
        r"\b\d{10}\b",
        original_text
    )

    phone = phone_match.group() if phone_match else "Not Found"

    # Projects

    projects = extract_projects(original_text)

    # Education

    education = extract_education(original_text)

    # Experience

    experience = detect_experience(original_text)

    # ATS Score

    score_breakdown = calculate_score_breakdown(
        found_skills,
        projects,
        education,
        experience,
        email,
        phone
    )

    score = sum(score_breakdown.values())

    # Career Matches

    career_matches = {}
    role_details = {}

    for role, required_skills in career_paths.items():

        matched_skills = [s for s in required_skills if s in found_skills]
        missing_for_role = [s for s in required_skills if s not in found_skills]
        matched = len(matched_skills)
        percentage = int(
            (matched / len(required_skills)) * 100
        )

        career_matches[role] = percentage
        role_details[role] = {
            "percentage": percentage,
            "matched_skills": matched_skills,
            "missing_skills": missing_for_role
        }

    # Resume Strength

    if score >= 80:
        strength = "Excellent"

    elif score >= 60:
        strength = "Good"

    elif score >= 40:
        strength = "Average"

    else:
        strength = "Needs Improvement"

    # Recommendations

    recommendations = []

    for skill in missing_skills[:3]:
        recommendations.append(
            f"Learn {skill} to improve your resume"
        )

    return {
        "name": name,
        "email": email,
        "phone": phone,
        "education": education,
        "experience": experience,
        "projects": projects,
        "resume_score": score,
        "score_breakdown": score_breakdown,
        "skills_found": found_skills,
        "missing_skills": missing_skills[:5],
        "career_matches": career_matches,
        "role_details": role_details,
        "resume_strength": strength,
        "recommendations": recommendations
    }
