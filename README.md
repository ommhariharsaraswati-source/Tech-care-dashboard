# Tech.Care – Patient Analytics Dashboard

A responsive, single-page healthcare dashboard built with **HTML5, CSS3, JavaScript, and Chart.js**. It integrates with a RESTful Patient Data API to dynamically fetch, parse, and visualize patient health metrics, vitals, diagnostic history, and lab results.

## Key Features
- **REST API Integration:** Fetches live patient JSON data using Basic Authentication and dynamically renders profile details, vitals, and medical history.
- **Blood Pressure Visualization:** Interactive 6-month Systolic and Diastolic blood pressure line chart built with **Chart.js**.
- **Vital Signs Monitoring:** Dedicated metric cards displaying Respiratory Rate, Body Temperature, and Heart Rate with status indicators.
- **Diagnostic & Lab Records:** Structured diagnostic history table and lab results list for quick clinical overview.
- **Responsive Layout:** Clean three-column interface designed for clarity and maintainability.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Data Visualization:** Chart.js
- **API Handling:** Fetch API, RESTful JSON Parsing, Basic Authentication

## Project Structure
```text
Tech-care-dashboard/
├── assets/
│   ├── dr-simmons.png
│   ├── Heart.png
│   ├── respiratory.png
│   └── temperature.png
├── index.html
├── style.css
└── script.js
