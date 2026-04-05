const appData = {
  storageKey: "raportoKosovaReports",
  municipalities: [
    "Prishtine",
    "Prizren",
    "Peje",
    "Gjilan",
    "Ferizaj",
    "Gjakove",
    "Mitrovice"
  ],
  categories: [
    "Rruge te demtuara",
    "Ndricim publik",
    "Mbeturina",
    "Uje dhe kanalizim",
    "Parke dhe hapesira publike",
    "Parking ilegal",
    "Siguri publike"
  ],
  priorities: ["E ulet", "Mesatare", "E larte", "Urgjente"],
  statuses: ["Pending", "In Review", "Resolved"]
};

function getReports() {
  return JSON.parse(localStorage.getItem(appData.storageKey) || "[]");
}

function saveReports(reports) {
  localStorage.setItem(appData.storageKey, JSON.stringify(reports));
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("sq-AL", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
