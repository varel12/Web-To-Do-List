// Ambil elemen
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Event ketika klik tombol tambah
addBtn.addEventListener("click", addTask);

// Event enter di input
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Fungsi menambahkan tugas
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Tulis dulu kegiatannya!");
        return;
    }

    // Buat elemen <li>
    const li = document.createElement("li");

    // Tambahkan teks tugas
    const span = document.createElement("span");
    span.textContent = taskText;

    // Buat container tombol
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Tombol selesai
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Selesai";
    completeBtn.classList.add("completeBtn");
    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.onclick = function () {
        li.remove();
    };

    // Susun elemen
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);

    // Kosongkan input
    taskInput.value = "";
}
