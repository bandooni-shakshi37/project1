let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

function addJob() {
    let company = document.getElementById("company").value;
    let role = document.getElementById("role").value;
    let status = document.getElementById("status").value;

    if (company === "" || role === "") {
        alert("Fill all fields");
        return;
    }

    let job = {
        id: Date.now(),
        company,
        role,
        status
    };

    jobs.push(job);
    saveJobs();
    displayJobs();
}

function displayJobs() {
    document.querySelectorAll(".column").forEach(col => {
        col.innerHTML = `<h2>${col.id}</h2>`;
    });

    jobs.forEach(job => {
        let card = document.createElement("div");
        card.className = "job-card";
        card.innerHTML = `
            <strong>${job.company}</strong><br>
            ${job.role}<br>
            <button onclick="deleteJob(${job.id})">Delete</button>
        `;

        document.getElementById(job.status).appendChild(card);
    });
}

function deleteJob(id) {
    jobs = jobs.filter(job => job.id !== id);
    saveJobs();
    displayJobs();
}

displayJobs();