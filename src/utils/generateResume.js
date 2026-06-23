import jsPDF from "jspdf";

export function generateResume() {
  const doc = new jsPDF();

  // TITLE
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Lima Rahimzai", 20, 20);

  // SUBTITLE
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Frontend Developer | React Learner | AI Engineering Student", 20, 30);

  // CONTACT
  doc.text("GitHub: https://github.com/codestrom001", 20, 45);
  doc.text("LinkedIn: www.linkedin.com/in/lima-rahimzai-aa8690410", 20, 55);

  // ABOUT
  doc.setFont("helvetica", "bold");
  doc.text("About Me", 20, 75);

  doc.setFont("helvetica", "normal");
  doc.text(
    "16-year-old student from Kabul, Afghanistan learning frontend development and AI engineering. Passionate about building modern web apps.",
    20,
    85,
    { maxWidth: 170 }
  );

  // SKILLS
  doc.setFont("helvetica", "bold");
  doc.text("Skills", 20, 110);

  doc.setFont("helvetica", "normal");
  doc.text("HTML, CSS, JavaScript, React, Vite, GitHub", 20, 120);

  // SAVE FILE
  doc.save("Lima-Rahimzai-Resume.pdf");
}