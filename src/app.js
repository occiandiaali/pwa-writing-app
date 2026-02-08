// Register service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("service-worker.js")
    .then(() => console.log("Service Worker registered"));
}

const editor = document.getElementById("editor");

// Load saved draft on startup
window.addEventListener("load", () => {
  const savedDraft = localStorage.getItem("draft");
  if (savedDraft) {
    editor.value = savedDraft;
    console.log("Draft loaded from localStorage");
  }
});

// Save draft automatically on input
editor.addEventListener("input", () => {
  localStorage.setItem("draft", editor.value);
});

// Export TXT
function exportTXT() {
  const content = editor.value;
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "document.txt";
  link.click();
}

// Export HTML
function exportHTML() {
  const content = editor.value;
  const htmlContent = `<html><body><pre>${content}</pre></body></html>`;
  const blob = new Blob([htmlContent], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "document.html";
  link.click();
}

// Export PDF (using jsPDF)
function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const content = editor.value;
  // Wrap text automatically
  const lines = doc.splitTextToSize(content, 180);
  doc.text(lines, 10, 10);
  //doc.text(content, 10, 10);
  doc.save("document.pdf");
}

// // Export DOCX (using docx.js)
// function exportDOCX() {
//   const content = editor.value;
//   if (window.docx !== undefined) {
//     const { Document, Packer, Paragraph } = window.docx;
//     const doc = new Document({
//       sections: [
//         {
//           properties: {},
//           children: [new Paragraph(content)],
//         },
//       ],
//     });
//     Packer.toBlob(doc).then((blob) => {
//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = "document.docx";
//       link.click();
//     });
//   } else {
//     alert("Can't process DOCX format for now.");
//   }
// }
function exportDOCX() {
  const content = editor.value;
  // Example: wrap text with headings, bold, and line breaks
  const htmlContent = ` <html> 
   <body> 
   <h1>My Document Title</h1> 
   <p><strong>Introduction:</strong></p> 
   <p>${content.replace(/\n/g, "<br/>")}</p> 
   <h2>Closing Notes</h2> 
   <p><em>This was generated with html-docx-js.</em></p> 
   </body> 
   </html> `;
  // Wrap content in basic HTML so html-docx-js can convert it
  // const htmlContent = `<html><body><p>${content.replace(/\n/g, "<br/>")}</p></body></html>`;
  const converted = window.htmlDocx.asBlob(htmlContent);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(converted);
  link.download = "document.docx";
  link.click();
}

// function exportDOCX() {
//     const content = editor.value;
//     // Wrap text in HTML, replace newlines with <br/>
//      const htmlContent = `<html><body><p>${content.replace(/\n/g, "<br/>")}</p></body></html>`;
//      const blob = window.htmlDocx.asBlob(htmlContent);
//      const link = document.createElement("a");
//      link.href = URL.createObjectURL(blob);
//      link.download = "document.docx";
//      link.click();
//     }

// Clear draft (editor + localStorage)
function clearDraft() {
  if (confirm("Are you sure you want to clear the draft?")) {
    editor.value = "";
    localStorage.removeItem("draft");
    console.log("Draft cleared");
  }
}
