// Load leads from localStorage
let leads = JSON.parse(localStorage.getItem("leads")) || [];

// Display Leads
function displayLeads() {
  const list = document.getElementById("leadsList");
  const search = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;

  list.innerHTML = "";

  let total = 0;
  let converted = 0;

  leads.forEach((lead, index) => {

    const matchSearch = lead.name.toLowerCase().includes(search);
    const matchFilter = filter === "All" || lead.status === filter;

    if (matchSearch && matchFilter) {

      total++;

      if (lead.status === "Converted") {
        converted++;
      }

      list.innerHTML += `
        <div class="glass">
          <h3>${lead.name}</h3>
          <p>Email: ${lead.email}</p>
          <p>Source: ${lead.source}</p>
          <p>Status: ${lead.status}</p>

          <button onclick="updateStatus(${index})">Contacted</button>
          <button onclick="convertLead(${index})">Converted</button>
          <button onclick="deleteLead(${index})">Delete</button>

          <br><br>
          <input 
            placeholder="Add note"
            value="${lead.notes || ""}"
            onchange="addNote(${index}, this.value)"
          />
        </div>
      `;
    }
  });

  // Stats
  document.getElementById("stats").innerHTML = `
    <h3>Total Leads: ${total}</h3>
    <h3>Converted: ${converted}</h3>
  `;
}

// Add Lead
function addLead() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const source = document.getElementById("source").value;

  if (!name || !email) {
    alert("Please enter name and email");
    return;
  }

  const newLead = {
    name,
    email,
    source,
    status: "New",
    notes: ""
  };

  leads.push(newLead);
  localStorage.setItem("leads", JSON.stringify(leads));

  displayLeads();

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("source").value = "";
}

// Update Status
function updateStatus(index) {
  leads[index].status = "Contacted";
  localStorage.setItem("leads", JSON.stringify(leads));
  displayLeads();
}

// Convert Lead
function convertLead(index) {
  leads[index].status = "Converted";
  localStorage.setItem("leads", JSON.stringify(leads));
  displayLeads();
}

// Delete Lead
function deleteLead(index) {
  leads.splice(index, 1);
  localStorage.setItem("leads", JSON.stringify(leads));
  displayLeads();
}

// Add Note
function addNote(index, note) {
  leads[index].notes = note;
  localStorage.setItem("leads", JSON.stringify(leads));
}

// Initial Load
displayLeads();