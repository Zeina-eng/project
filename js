document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- UPLOAD PAGE ---------------- */
  const uploadForm = document.getElementById("uploadForm");
  if (uploadForm) {
    uploadForm.addEventListener("submit", function(e) {
      e.preventDefault();

      const title = uploadForm.title.value.trim();
      const description = uploadForm.description.value.trim();
      const subject = uploadForm.subject.value.trim();
      const file = uploadForm.file.value.split("\\").pop();

      if (!title || !description || !subject || !file) {
        alert("Please fill all fields.");
        return;
      }

      let notes = JSON.parse(localStorage.getItem("notes") || "[]");
      notes.push({ title, description, subject, file });
      localStorage.setItem("notes", JSON.stringify(notes));

      alert("Note uploaded successfully!");
      uploadForm.reset();
    });
  }


  /* ---------------- SEARCH ON SAME PAGE ---------------- */
  const searchForm = document.querySelector("form");
  const searchInput = document.querySelector("input[name='search']");
  const resultsDiv = document.getElementById("results");

  if (searchForm && searchInput && resultsDiv) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.toLowerCase().trim();

      let notes = JSON.parse(localStorage.getItem("notes") || "[]");
      resultsDiv.innerHTML = "";

      if (query === "") {
        resultsDiv.innerHTML = "<p>Please enter something to search.</p>";
        return;
      }

      const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(query) ||
        note.subject.toLowerCase().includes(query) ||
        note.description.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        resultsDiv.innerHTML = `<p>No results found for "<b>${query}</b>".</p>`;
        return;
      }

      filtered.forEach((note, idx) => {
        resultsDiv.innerHTML += `
          <div class="note-card">
            <p><b>${idx + 1}. ${note.title}</b> (${note.subject})</p>
            <p>${note.description}</p>
            <p><i>File: ${note.file}</i></p>
          </div>
        `;
      });
    });
  }

});
