# PySheet — Smart Attendance & Marksheet Manager

**PySheet** is an open-source, lightweight web application built with **HTML, CSS, and JavaScript** designed for teachers and coaching classes to manage student attendance and generate printable marksheets right from the browser—no backend or external database required.

---

## Key Features

- **Personalized Entry:** Teachers enter their name to access the main dashboard, which splits into two streamlined modules: **Mark Attendance** and **Marksheet Manager**.
- **Attendance Tracking & WhatsApp Alerts:** Record student details alongside parent phone numbers and email addresses. Mark students as **Present**, **Late**, or **Absent**, with all data saved locally in browser storage (`localStorage`). Instantly notify parents via WhatsApp with pre-filled messages (e.g., *"Your ward [Name] has arrived at [School Name]"*). Search records by keyword, name, or class, and export monthly attendance reports directly to PDF.
- **Dynamic Marksheet Manager:** Enter student details and roll numbers, and let the system automatically calculate attendance percentages from total and present days. Choose the exact number of subjects to dynamically generate input columns for subject names, full marks, and marks obtained—complete with a **Practical** checkbox that reveals practical mark fields when needed.
- **Custom Branding & Built-In Background Remover:** Upload your school or class logo and add teacher/principal signatures. The built-in background remover automatically cleans up uploaded signature photos for a crisp, official look.
- **Save & Export Anywhere:** All generated marksheets and attendance logs are saved in browser storage so you can revisit, view, or print them as PDFs anytime.

---

## Folder Structure

```text
PySheet/
├── index.html          # Main entry point and dashboard interface
├── style.css           # Styling, layout, and print/PDF formatting
├── script.js           # Attendance, WhatsApp, marksheet & localStorage logic
└── README.md           # Project documentation
```
Because PySheet runs entirely in the browser, there are no complex dependencies to install.

1. Clone the repository (or click Code → Download ZIP on GitHub and extract it):

   git clone https://github.com/VighneshJamsutkar/PySheet.git
3. Open the Folder
   cd PySheet
4. Launch the app:
   Double-click index.html to open it in any modern web browser (Chrome, Edge, Firefox, etc.).

**Contributing**
PySheet is open to everyone! If you'd like to improve features, fix bugs, or enhance the design:

1. Fork the repository.
2. Create a new branch (git checkout -b feature/your-feature-name).
3. Commit your changes (git commit -m "Add your feature description").
4. Push to the branch (git push origin feature/your-feature-name).
5. Open a Pull Request.
