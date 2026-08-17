const createBtn = document.querySelector(".btn");
const contentBox = document.querySelector(".notes-container");

// Show saved notes
function showNotes() {
    contentBox.innerHTML = localStorage.getItem("notes") || "";
}

showNotes();

// Save notes
function updateStorage() {
    localStorage.setItem("notes", contentBox.innerHTML);
}

// Create new note
createBtn.addEventListener("click", () => {

    const note = document.createElement("div");
    note.className = "input-box";

    const text = document.createElement("div");
    text.className = "note-text";
    text.contentEditable = "true";

    const icon = document.createElement("i");
    icon.classList.add("fa-solid", "fa-trash");
    icon.id = "del-trash";

    note.appendChild(text);
    note.appendChild(icon);

    contentBox.appendChild(note);

    text.focus();

    updateStorage();
});

// Delete note
contentBox.addEventListener("click", (e) => {

    if (e.target.id === "del-trash") {
        e.target.parentElement.remove();
        updateStorage();
    }
});

// Save while typing
contentBox.addEventListener("input", (e) => {

    if (e.target.classList.contains("note-text")) {
        updateStorage();
    }

});

