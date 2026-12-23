/* ================= CAREER DATA ================= */

const careers = {

    "Frontend Developer": [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Git"
    ],

    "Backend Developer": [
        "JavaScript",
        "Python",
        "Git"
    ],

    "Data Analyst": [
        "Python",
        "Excel",
        "SQL",
        "Data Analysis"
    ],

    "Python Developer": [
        "Python",
        "SQL",
        "Git",
        "Problem Solving"
    ]

};


/* ================= USER SKILLS ================= */

let skills = {

    HTML: 80,
    CSS: 70,
    JavaScript: 50,
    React: 30,
    Git: 40

};

let selectedCareer = "";

let certificates = [];


/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const menu = document.getElementById("navMenu");

    menu.classList.toggle("active");

}


/* ================= PROFILE ================= */

function saveProfile() {

    const name =
        document.getElementById("studentName").value;

    const college =
        document.getElementById("college").value;

    const course =
        document.getElementById("course").value;

    const year =
        document.getElementById("year").value;


    if (!name || !college || !course || !year) {

        document.getElementById("profileMessage").innerText =
            "⚠️ Please complete all profile fields.";

        return;
    }


    const profile = {

        name,
        college,
        course,
        year

    };


    localStorage.setItem(
        "studentProfile",
        JSON.stringify(profile)
    );


    document.getElementById("profileMessage").innerText =
        `✓ Welcome ${name}! Your profile has been saved.`;

}


/* ================= CAREER ================= */

function selectCareer(career) {

    selectedCareer = career;

    localStorage.setItem(
        "selectedCareer",
        career
    );


    document.getElementById("selectedCareer")
        .innerText = career;


    const required =
        careers[career] || [];


    document.getElementById("requiredSkills")
        .innerText =
        "Required Skills: " + required.join(" • ");


    updateSkillGap();

    updateReadiness();

}


/* ================= SKILLS ================= */

function updateSkill(skillName) {

    const element =
        document.getElementById(
            skillName + "Skill"
        );


    const value =
        Number(element.value);


    const key =
        skillName.charAt(0).toUpperCase()
        + skillName.slice(1);


    skills[key] = value;


    document.getElementById(
        skillName + "Value"
    ).innerText = value + "%";


    localStorage.setItem(
        "skills",
        JSON.stringify(skills)
    );


    updateSkillGap();

    updateReadiness();

}


/* ================= SKILL GAP ================= */

function updateSkillGap() {

    if (!selectedCareer) return;


    const required =
        careers[selectedCareer];


    const requiredBox =
        document.getElementById(
            "requiredSkillList"
        );

    const statusBox =
        document.getElementById(
            "skillStatusList"
        );


    requiredBox.innerHTML = "";

    statusBox.innerHTML = "";


    required.forEach((skill, index) => {

        const value =
            skills[skill] || 0;


        let status = "";
        let className = "";


        if (value >= 75) {

            status = "✓ Strong";
            className = "complete";

        } else if (value >= 40) {

            status = "⚠ Improve";
            className = "improve";

        } else {

            status = "✕ Missing";
            className = "missing";

        }


        requiredBox.innerHTML += `

            <div class="gap-item">

                <span>${skill}</span>

                <span class="status ${className}">
                    ${status}
                </span>

            </div>

        `;


        statusBox.innerHTML += `

            <div class="gap-item">

                <span>${skill}</span>

                <strong>${value}%</strong>

            </div>

        `;

    });


    generateNextSteps(required);

}


/* ================= NEXT STEPS ================= */

function generateNextSteps(requiredSkills) {

    const box =
        document.getElementById("nextSteps");


    box.innerHTML = "";


    let step = 1;


    requiredSkills.forEach(skill => {

        const value =
            skills[skill] || 0;


        if (value < 75) {

            let message;


            if (value < 40) {

                message =
                    `Start learning ${skill} from the basics.`;

            } else {

                message =
                    `Improve your ${skill} skills through practice and projects.`;

            }


            box.innerHTML += `

                <div class="action-item">

                    <span class="action-number">
                        ${String(step).padStart(2, "0")}
                    </span>

                    <p>
                        <strong>${skill}</strong> —
                        ${message}
                    </p>

                </div>

            `;


            step++;

        }

    });


    if (step === 1) {

        box.innerHTML = `

            <div class="action-item">

                <span class="action-number">✓</span>

                <p>
                    Great work! Your required skills are
                    at a strong level. Focus on advanced
                    projects and interview preparation.
                </p>

            </div>

        `;

    }

}


/* ================= CERTIFICATES ================= */

function addCertificate() {

    const name =
        document.getElementById(
            "certificateName"
        ).value.trim();


    const platform =
        document.getElementById(
            "certificatePlatform"
        ).value.trim();


    if (!name || !platform) {

        alert(
            "Please enter certificate name and platform."
        );

        return;

    }


    certificates.push({

        name,
        platform

    });


    localStorage.setItem(
        "certificates",
        JSON.stringify(certificates)
    );


    document.getElementById(
        "certificateName"
    ).value = "";


    document.getElementById(
        "certificatePlatform"
    ).value = "";


    displayCertificates();

    updateReadiness();

}


/* ================= DISPLAY CERTIFICATES ================= */

function displayCertificates() {

    const box =
        document.getElementById(
            "certificateList"
        );


    box.innerHTML = "";


    certificates.forEach(cert => {

        box.innerHTML += `

            <div class="certificate">

                <div class="certificate-icon">
                    🏆
                </div>

                <h3>
                    ${cert.name}
                </h3>

                <p>
                    Issued by ${cert.platform}
                </p>

            </div>

        `;

    });

}


/* ================= RESUME ================= */

function updateResume() {

    const checkboxes =
        document.querySelectorAll(
            ".check-list input"
        );


    const completed =
        [...checkboxes]
        .filter(box => box.checked)
        .length;


    const percent =
        Math.round(
            (completed / checkboxes.length) * 100
        );


    document.getElementById(
        "resumePercent"
    ).innerText = percent + "%";


    document.getElementById(
        "resumeProgress"
    ).style.width = percent + "%";


    localStorage.setItem(
        "resumeProgress",
        percent
    );


    updateReadiness();

}


/* ================= CAREER READINESS ================= */

function calculateReadiness() {

    let skillScore = 0;


    if (selectedCareer) {

        const required =
            careers[selectedCareer];


        const total =
            required.length;


        let totalValue = 0;


        required.forEach(skill => {

            totalValue +=
                skills[skill] || 0;

        });


        skillScore =
            totalValue / total;

    } else {

        skillScore =
            Object.values(skills)
            .reduce((a,b) => a+b, 0)
            /
            Object.values(skills).length;

    }


    const certificateScore =
        Math.min(
            certificates.length * 20,
            100
        );


    const resumeScore =
        Number(
            localStorage.getItem(
                "resumeProgress"
            )
        ) || 0;


    /*
        Final formula

        Skills      = 60%
        Certificates = 15%
        Resume       = 25%
    */

    const finalScore =
        Math.round(

            (skillScore * 0.60) +

            (certificateScore * 0.15) +

            (resumeScore * 0.25)

        );


    return Math.min(
        100,
        finalScore
    );

}


/* ================= FEEDBACK ================= */

function updateReadiness() {

    const score =
        calculateReadiness();


    let level;
    let message;
    let action;


    if (score <= 20) {

        level =
            "🌱 Starting Point";

        message =
            "Everyone starts somewhere. You are at the beginning of your career journey—start with one skill today and keep moving forward.";

        action =
            "Choose one important skill and start learning it today.";

    }

    else if (score <= 50) {

        level =
            "🚀 Building Phase";

        message =
            "Good progress! You have started building your career foundation. Keep learning consistently and close your skill gaps one by one.";

        action =
            "Pick your biggest skill gap and practice it regularly.";

    }

    else if (score <= 70) {

        level =
            "⭐ On the Right Track";

        message =
            "You are doing well and are above the basic level. Keep improving your missing skills and strengthen your profile to become career-ready.";

        action =
            "Improve your missing skills and build a practical project.";

    }

    else if (score <= 90) {

        level =
            "🏆 Strong Progress";

        message =
            "Excellent progress! You are moving strongly toward your career goal. Keep improving and focus on the remaining gaps.";

        action =
            "Focus on your remaining skill gaps and strengthen your projects.";

    }

    else {

        level =
            "👑 Career Ready";

        message =
            "Outstanding work! You have built a strong career profile. Stay consistent, keep learning, and remember—there is always something new to master.";

        action =
            "Keep learning advanced skills and prepare for interviews.";

    }


    /* MAIN READINESS */

    document.getElementById(
        "readinessScore"
    ).innerText =
        score + "%";


    document.getElementById(
        "readinessLevel"
    ).innerText =
        level;


    document.getElementById(
        "feedbackTitle"
    ).innerText =
        level;


    document.getElementById(
        "feedbackMessage"
    ).innerText =
        message;


    document.getElementById(
        "feedbackAction"
    ).innerText =
        action;


    /* HERO */

    document.getElementById(
        "heroScore"
    ).innerText =
        score + "%";


    document.getElementById(
        "heroLevel"
    ).innerText =
        level.replace(/[^\w\s]/gi, "");


    document.getElementById(
        "heroProgress"
    ).style.width =
        score + "%";


    /* CIRCLE */

    document.querySelector(
        ".big-score"
    ).style.background = `

        radial-gradient(
            white 60%,
            transparent 61%
        ),

        conic-gradient(
            #681d35 ${score}%,
            #f8dce6 ${score}%
        )

    `;

}


/* ================= LOAD SAVED DATA ================= */

function loadData() {

    /* PROFILE */

    const profile =
        JSON.parse(
            localStorage.getItem(
                "studentProfile"
            )
        );


    if (profile) {

        document.getElementById(
            "studentName"
        ).value = profile.name;

        document.getElementById(
            "college"
        ).value = profile.college;

        document.getElementById(
            "course"
        ).value = profile.course;

        document.getElementById(
            "year"
        ).value = profile.year;

    }


    /* CAREER */

    const savedCareer =
        localStorage.getItem(
            "selectedCareer"
        );


    if (savedCareer) {

        selectedCareer =
            savedCareer;

        document.getElementById(
            "selectedCareer"
        ).innerText =
            savedCareer;

        document.getElementById(
            "requiredSkills"
        ).innerText =
            "Required Skills: " +
            careers[savedCareer].join(" • ");

    }


    /* SKILLS */

    const savedSkills =
        JSON.parse(
            localStorage.getItem(
                "skills"
            )
        );


    if (savedSkills) {

        skills = savedSkills;

        Object.keys(skills).forEach(skill => {

            const input =
                document.getElementById(
                    skill.toLowerCase() + "Skill"
                );

            const output =
                document.getElementById(
                    skill.toLowerCase() + "Value"
                );


            if (input) {

                input.value =
                    skills[skill];

            }


            if (output) {

                output.innerText =
                    skills[skill] + "%";

            }

        });

    }


    /* CERTIFICATES */

    const savedCertificates =
        JSON.parse(
            localStorage.getItem(
                "certificates"
            )
        );


    if (savedCertificates) {

        certificates =
            savedCertificates;

        displayCertificates();

    }


    /* RESUME */

    const resumeScore =
        localStorage.getItem(
            "resumeProgress"
        );


    if (resumeScore) {

        document.getElementById(
            "resumePercent"
        ).innerText =
            resumeScore + "%";

        document.getElementById(
            "resumeProgress"
        ).style.width =
            resumeScore + "%";

    }


    updateSkillGap();

    updateReadiness();

}


/* ================= START ================= */

window.addEventListener(
    "DOMContentLoaded",
    loadData
);