async function initPy() {
  window.pyodide = await loadPyodide({
    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/"
  });

  // Redirect Python print to JS
  await pyodide.runPythonAsync(`
import sys
from js import document

class OutputRedirect:
    def write(self, s):
        if s.strip():  # ignore empty strings
            output_div = document.getElementById("output")
            output_div.innerText += s + "\\n"
    def flush(self):
        pass

sys.stdout = OutputRedirect()
sys.stderr = OutputRedirect()
  `);

  console.log("Pyodide loaded", pyodide);
}

initPy();

async function runCode() {
    clearOutput();
  const code = document.getElementById("codeInput").value;
  try {
    await pyodide.runPythonAsync(code);
  } catch (err) {
    document.getElementById("output").innerText += "Error: " + err + "\n";
  }
}

function clearOutput() {
  document.getElementById("output").innerText = "";
}

function clearInput() {
  document.getElementById("codeInput").value = "";
}


const modeBtn = document.getElementById("dark-mode-btn");
const body = document.body;
const icon = modeBtn.querySelector("i");

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  icon.classList.replace("fa-moon", "fa-sun");
}

modeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");

  localStorage.setItem("theme", isDark ? "dark" : "light");
  if (isDark) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});