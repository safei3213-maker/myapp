const form = document.getElementById("dataForm");
const tableBody = document.querySelector("#dataTable tbody");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const usia = document.getElementById("usia").value;

  await fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Nama: nama, Usia: usia }),
  });

  form.reset();
  loadData();
});

async function loadData() {
  const res = await fetch("/data");
  const data = await res.json();

  tableBody.innerHTML = "";
  data.forEach((item) => {
    const row = `<tr><td>${item.Nama}</td><td>${item.Usia}</td></tr>`;
    tableBody.innerHTML += row;
  });
}

loadData();
