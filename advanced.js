let tickets = [];
let audioContext;

const btn = document.getElementById("btnTicket");
const themeButton = document.getElementById("themeButton");
const deviceInput = document.getElementById("device");
const issueInput = document.getElementById("issue");
const ticketList = document.getElementById("ticketList");
const pendingCount = document.getElementById("pendingCount");
const resolvedCount = document.getElementById("resolvedCount");
const modal = document.getElementById("modal");
const modalButton = document.getElementById("modalButton");

function playButtonSound() {
    if (audioContext === undefined) {
        audioContext = new AudioContext();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = 520;
    gain.gain.value = 0.08;

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.08);
}

document.addEventListener("click", function (event) {
    if (event.target.tagName === "BUTTON") {
        playButtonSound();
    }
});

function saveTickets() {
    localStorage.setItem("advancedTickets", JSON.stringify(tickets));
}

function saveTheme() {
    if (document.body.classList.contains("night")) {
        localStorage.setItem("advancedTheme", "night");
    } else {
        localStorage.setItem("advancedTheme", "day");
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem("advancedTheme");

    if (savedTheme === "night") {
        document.body.classList.add("night");
        themeButton.textContent = "☀";
        themeButton.title = "Day mode";
    }
}

function showModal() {
    modal.classList.add("show");
}

function hideModal() {
    modal.classList.remove("show");
}

function loadTickets() {
    const savedTickets = localStorage.getItem("advancedTickets");

    if (savedTickets !== null) {
        tickets = JSON.parse(savedTickets);
    }
}

function updateCounters() {
    let pending = 0;
    let resolved = 0;

    for (let i = 0; i < tickets.length; i++) {
        if (tickets[i].status === "Pending") {
            pending++;
        } else {
            resolved++;
        }
    }

    pendingCount.textContent = pending;
    resolvedCount.textContent = resolved;
}

function showTickets() {
    ticketList.innerHTML = "";

    for (let i = 0; i < tickets.length; i++) {
        const li = document.createElement("li");
        const ticketInfo = document.createElement("div");
        const statusText = document.createElement("span");
        const statusButton = document.createElement("button");

        li.className = tickets[i].status.toLowerCase();
        ticketInfo.className = "ticket-info";
        statusText.className = "status";
        statusButton.className = "ticket-button";

        statusText.textContent = tickets[i].status;
        ticketInfo.textContent = tickets[i].device + ": " + tickets[i].issue + " - ";
        ticketInfo.appendChild(statusText);

        if (tickets[i].status === "Pending") {
            statusButton.textContent = "✓";
            statusButton.title = "Mark as Resolved";
        } else {
            statusButton.textContent = "↺";
            statusButton.title = "Mark as Pending";
        }

        statusButton.addEventListener("click", function () {
            changeStatus(i);
        });

        li.appendChild(ticketInfo);
        li.appendChild(statusButton);
        ticketList.appendChild(li);
    }

    updateCounters();
}

function changeStatus(index) {
    if (tickets[index].status === "Pending") {
        tickets[index].status = "Resolved";
    } else {
        tickets[index].status = "Pending";
    }

    saveTickets();
    showTickets();
}

btn.addEventListener("click", function () {
    const device = deviceInput.value.trim();
    const issue = issueInput.value.trim();

    if (device === "" || issue === "") {
        showModal();
        return;
    }

    const ticket = {
        device: device,
        issue: issue,
        status: "Pending"
    };

    tickets.push(ticket);
    saveTickets();
    showTickets();

    deviceInput.value = "";
    issueInput.value = "";
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("night");

    if (document.body.classList.contains("night")) {
        themeButton.textContent = "☀";
        themeButton.title = "Day mode";
    } else {
        themeButton.textContent = "☾";
        themeButton.title = "Night mode";
    }

    saveTheme();
});

modalButton.addEventListener("click", hideModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        hideModal();
    }
});

loadTheme();
loadTickets();
showTickets();
