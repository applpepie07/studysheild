/* =====================================================
   STUDYSHIELD - COMPLETE JAVASCRIPT
===================================================== */


/* =====================================================
   GLOBAL DATA
===================================================== */

let completedTasks = Number(
    localStorage.getItem("studyShieldCompleted") || 0
);

let userSubjects = JSON.parse(
    localStorage.getItem("studyShieldSubjects") || "[]"
);


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showPage(pageName) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active-page");
    });


    const selectedPage =
        document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }


    const navItems =
        document.querySelectorAll(".nav-item");

    navItems.forEach(function(item) {
        item.classList.remove("active");
    });


    /* Update dashboard when opened */

    if (pageName === "progress") {
        updateProgressDashboard();
    }

    if (pageName === "subjects") {
        displayUserSubjects();
    }
}


/* =====================================================
   STUDY TASK / START BUTTON
===================================================== */

function startStudy(subjectName) {

    alert(
        "📚 Study session started!\n\n" +
        "Subject: " + subjectName
    );
}


/* Some versions of the HTML may use studyStart */

function studyStart() {

    const subjectElement =
        document.getElementById("studySubject");

    const durationElement =
        document.getElementById("studyDuration");


    const subject =
        subjectElement
            ? subjectElement.value
            : "your subject";


    const duration =
        durationElement
            ? durationElement.value
            : "25";


    alert(
        "📚 Study session started!\n\n" +
        subject +
        " for " +
        duration +
        " minutes."
    );
}


/* =====================================================
   MARK TASK AS COMPLETE
===================================================== */

function markComplete(button) {

    if (!button) return;


    if (button.dataset.completed === "true") {
        return;
    }


    button.dataset.completed = "true";

    button.innerText = "Done";

    button.classList.add("completed");


    completedTasks++;

    localStorage.setItem(
        "studyShieldCompleted",
        completedTasks
    );


    updateCompletedCount();
}


/* =====================================================
   UPDATE COMPLETED TASK COUNT
===================================================== */

function updateCompletedCount() {

    const elements =
        document.querySelectorAll(
            "#completedCount, #progressCompleted"
        );


    elements.forEach(function(element) {

        element.innerText =
            completedTasks;

    });
}


/* =====================================================
   ADD CUSTOM SUBJECT
===================================================== */

function addSubject() {

    const nameElement =
        document.getElementById("subjectName");

    const topicElement =
        document.getElementById("topicName");

    const confidenceElement =
        document.getElementById("confidence");

    const importanceElement =
        document.getElementById("importance");

    const examDaysElement =
        document.getElementById("examDays");


    if (
        !nameElement ||
        !topicElement ||
        !confidenceElement ||
        !importanceElement ||
        !examDaysElement
    ) {

        alert(
            "Something is missing from the subject form. " +
            "Please check the form fields."
        );

        return;
    }


    const name =
        nameElement.value.trim();

    const topic =
        topicElement.value.trim();

    const confidence =
        Number(confidenceElement.value);

    const importance =
        Number(importanceElement.value);

    const examDays =
        Number(examDaysElement.value);


    if (!name || !topic || !examDays) {

        alert(
            "Please fill in Subject, Topic and Days until exam."
        );

        return;
    }


    const subject = {

        id: Date.now(),

        name: name,

        topic: topic,

        confidence: confidence,

        importance: importance,

        examDays: examDays

    };


    userSubjects.push(subject);


    localStorage.setItem(
        "studyShieldSubjects",
        JSON.stringify(userSubjects)
    );


    /* Clear form */

    nameElement.value = "";

    topicElement.value = "";

    examDaysElement.value = "";


    /* Update website */

    displayUserSubjects();

    updateProgressDashboard();


    alert(
        "✅ " +
        name +
        " has been added!"
    );
}


/* =====================================================
   PRIORITY ALGORITHM
===================================================== */

/*
   Priority =
   40% Exam Urgency
   35% Weakness
   25% Importance
*/

function calculatePriority(subject) {

    let urgency;


    if (subject.examDays <= 1) {

        urgency = 5;

    } else if (subject.examDays <= 3) {

        urgency = 4.5;

    } else if (subject.examDays <= 7) {

        urgency = 4;

    } else if (subject.examDays <= 14) {

        urgency = 3;

    } else if (subject.examDays <= 30) {

        urgency = 2;

    } else {

        urgency = 1;

    }


    /* Low confidence = high weakness */

    const weakness =
        6 - subject.confidence;


    const score =
        (urgency * 0.40) +
        (weakness * 0.35) +
        (subject.importance * 0.25);


    return Number(
        score.toFixed(2)
    );
}


/* =====================================================
   DISPLAY CUSTOM SUBJECTS
===================================================== */

function displayUserSubjects() {

    const container =
        document.getElementById("userSubjects");


    if (!container) return;


    if (userSubjects.length === 0) {

        container.innerHTML = `

            <div class="empty-plan">

                <span>📚</span>

                <p>
                    No subjects added yet.
                    Add your first subject above!
                </p>

            </div>

        `;

        return;
    }


    /* Highest priority first */

    const sortedSubjects =
        [...userSubjects].sort(
            function(a, b) {

                return (
                    calculatePriority(b) -
                    calculatePriority(a)
                );

            }
        );


    container.innerHTML =
        sortedSubjects.map(function(subject) {


            const confidencePercent =
                subject.confidence * 20;


            const priority =
                calculatePriority(subject);


            let priorityText;
            let priorityIcon;


            if (priority >= 4) {

                priorityText =
                    "HIGH PRIORITY";

                priorityIcon = "🔴";

            } else if (priority >= 3) {

                priorityText =
                    "MEDIUM PRIORITY";

                priorityIcon = "🟡";

            } else {

                priorityText =
                    "LOW PRIORITY";

                priorityIcon = "🟢";

            }


            return `

                <div class="large-subject">

                    <h2>
                        📚 ${subject.name}
                    </h2>

                    <p>
                        ${subject.topic}
                    </p>

                    <p>
                        Confidence:
                        <strong>
                            ${confidencePercent}%
                        </strong>
                    </p>


                    <div class="progress">

                        <div
                            class="progress-fill"
                            style="width:${confidencePercent}%">
                        </div>

                    </div>


                    <p>
                        📅 Exam in
                        ${subject.examDays}
                        days
                    </p>


                    <p>
                        ⭐ Importance:
                        ${subject.importance}/5
                    </p>


                    <p>
                        ${priorityIcon}
                        <strong>
                            ${priorityText}
                        </strong>
                    </p>


                    <p>
                        Priority score:
                        ${priority}/5
                    </p>


                    <button
                        onclick="removeSubject(${subject.id})">

                        Remove

                    </button>

                </div>

            `;

        }).join("");
}


/* =====================================================
   REMOVE SUBJECT
===================================================== */

function removeSubject(id) {

    userSubjects =
        userSubjects.filter(
            function(subject) {
                return subject.id !== id;
            }
        );


    localStorage.setItem(
        "studyShieldSubjects",
        JSON.stringify(userSubjects)
    );


    displayUserSubjects();

    updateProgressDashboard();
}


/* =====================================================
   PROGRESS DASHBOARD
===================================================== */

function updateProgressDashboard() {

    const totalElement =
        document.getElementById("totalSubjects");

    const averageElement =
        document.getElementById("averageConfidence");

    const progressElement =
        document.getElementById("progressSubjects");

    const weakestElement =
        document.getElementById("weakestSubject");

    const completedElement =
        document.getElementById("progressCompleted");


    /* Total subjects */

    if (totalElement) {

        totalElement.innerText =
            userSubjects.length;

    }


    /* Completed tasks */

    if (completedElement) {

        completedElement.innerText =
            completedTasks;

    }


    /* Average confidence */

    if (averageElement) {

        if (userSubjects.length === 0) {

            averageElement.innerText =
                "0%";

        } else {

            const totalConfidence =
                userSubjects.reduce(
                    function(sum, subject) {

                        return (
                            sum +
                            subject.confidence
                        );

                    },
                    0
                );


            const average =
                Math.round(
                    (
                        totalConfidence /
                        (
                            userSubjects.length * 5
                        )
                    ) * 100
                );


            averageElement.innerText =
                average + "%";
        }
    }


    /* Individual subject progress */

    if (progressElement) {

        if (userSubjects.length === 0) {

            progressElement.innerHTML =
                "<p>Add subjects to see your progress.</p>";

        } else {

            progressElement.innerHTML =
                userSubjects.map(
                    function(subject) {

                        const percentage =
                            subject.confidence * 20;


                        return `

                            <div class="dashboard-progress">

                                <div
                                    class="dashboard-progress-header">

                                    <strong>
                                        ${subject.name}
                                    </strong>

                                    <span>
                                        ${percentage}%
                                    </span>

                                </div>


                                <div class="progress">

                                    <div
                                        class="progress-fill"
                                        style="width:${percentage}%">
                                    </div>

                                </div>

                            </div>

                        `;

                    }
                ).join("");
        }
    }


    /* Weakest subject */

    if (weakestElement) {

        if (userSubjects.length === 0) {

            weakestElement.innerHTML =
                "Add subjects to see which area needs attention.";

        } else {

            const weakest =
                [...userSubjects].sort(
                    function(a, b) {

                        return (
                            a.confidence -
                            b.confidence
                        );

                    }
                )[0];


            weakestElement.innerHTML = `

                <div class="attention-card">

                    <div>

                        <strong>
                            ${weakest.name}
                        </strong>

                        <p>
                            ${weakest.topic}
                        </p>

                    </div>


                    <span>
                        Needs attention
                    </span>

                </div>

            `;
        }
    }
}


/* =====================================================
   SMART PLAN
===================================================== */

function generateSmartPlan() {

    if (userSubjects.length === 0) {

        alert(
            "Add some subjects first so StudyShield can create your plan."
        );

        return;
    }


    const sortedSubjects =
        [...userSubjects].sort(
            function(a, b) {

                return (
                    calculatePriority(b) -
                    calculatePriority(a)
                );

            }
        );


    const planElement =
        document.getElementById("todayPlan");


    if (!planElement) {

        alert(
            "Your Smart Planner is ready, but the plan area isn't on this page yet."
        );

        return;
    }


    planElement.innerHTML =
        sortedSubjects
            .slice(0, 3)
            .map(function(subject, index) {

                return `

                    <div class="plan-item">

                        <strong>
                            ${index + 1}.
                            ${subject.name}
                        </strong>

                        <p>
                            ${subject.topic}
                        </p>

                        <span>
                            Priority:
                            ${calculatePriority(subject)}/5
                        </span>

                    </div>

                `;

            })
            .join("");
}


/* =====================================================
   AI ASSISTANT
===================================================== */

function sendMessage() {

    const input =
        document.getElementById("userMessage");


    const chat =
        document.getElementById("chatMessages");


    if (!input || !chat) return;


    const message =
        input.value.trim();


    if (!message) return;


    /* User message */

    chat.innerHTML += `

        <div class="user-message">

            ${message}

        </div>

    `;


    let response =
        "I can help you plan your studies! " +
        "Tell me your exam date, subjects and how confident you feel in each one.";


    const lowerMessage =
        message.toLowerCase();


    if (
        lowerMessage.includes("tomorrow")
    ) {

        response =
            "Your exam is tomorrow, so focus on your weakest and highest-priority topics first. Take short breaks and avoid trying to learn everything at once.";

    } else if (
        lowerMessage.includes("tired")
    ) {

        response =
            "Take a short break, drink some water, and then choose one small topic to finish. A focused session is better than trying to study everything at once.";

    } else if (
        lowerMessage.includes("plan")
    ) {

        response =
            "I can create a priority-based plan using your exam urgency, confidence and topic importance.";

    }


    chat.innerHTML += `

        <div class="ai-message">

            ${response}

        </div>

    `;


    input.value = "";

    chat.scrollTop =
        chat.scrollHeight;
}


/* =====================================================
   ENTER KEY FOR AI ASSISTANT
===================================================== */

function handleEnter(event) {

    if (
        event.key === "Enter"
    ) {

        sendMessage();

    }
}


/* =====================================================
   PAGE INITIALIZATION
===================================================== */

window.addEventListener(
    "DOMContentLoaded",
    function() {

        displayUserSubjects();

        updateProgressDashboard();

        updateCompletedCount();

    }
);