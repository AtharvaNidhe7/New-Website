// LOGIN
function login() {
  document.getElementById("auth").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
}

// LOGOUT
function logout() {
  document.getElementById("auth").classList.remove("hidden");
  document.getElementById("app").classList.add("hidden");
}

// STORAGE
let data = JSON.parse(localStorage.getItem("festData")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [];

// REGISTER
function register() {
  let name = document.getElementById("name").value;
  let event = document.getElementById("event").value;

  data.push({ name, event, status: "Pending" });
  localStorage.setItem("festData", JSON.stringify(data));
  renderTable();
}

// TABLE
function renderTable() {
  let search = document.getElementById("search").value.toLowerCase();
  let table = document.getElementById("table");
  table.innerHTML = "";

  data
    .filter(d => d.name.toLowerCase().includes(search))
    .forEach((d, i) => {
      table.innerHTML += `
        <tr>
          <td>${d.name}</td>
          <td>${d.event}</td>
          <td>${d.status}</td>
          <td>
            <button onclick="updateStatus(${i},'Approved')">✔</button>
            <button onclick="updateStatus(${i},'Rejected')">✖</button>
          </td>
        </tr>
      `;
    });
}

function updateStatus(i, status) {
  data[i].status = status;
  localStorage.setItem("festData", JSON.stringify(data));
  renderTable();
}

// CERTIFICATE
function generateCert() {
  let name = document.getElementById("certName").value;
  let type = document.getElementById("certType").value;

  document.getElementById("certPreview").innerHTML =
    `${name} - ${type} Certificate`;
}

// ATTENDANCE
function markAttendance() {
  let name = document.getElementById("attName").value;
  attendance.push(name);
  localStorage.setItem("attendance", JSON.stringify(attendance));

  document.getElementById("attCount").innerText =
    "Present: " + attendance.length;
}

// PASS
function generatePass() {
  let name = document.getElementById("passName").value;

  document.getElementById("passPreview").innerHTML =
    `🎫 Pass for ${name} (QR: ####)`;
}

// EVENTS
function addEvent() {
  let name = document.getElementById("eventName").value;
  events.push(name);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

function renderEvents() {
  let list = document.getElementById("eventList");
  list.innerHTML = "";

  events.forEach(e => {
    list.innerHTML += `<li>${e}</li>`;
  });
}

// INIT
renderTable();
renderEvents();