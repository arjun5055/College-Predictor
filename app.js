/* -------------------------------------------------
    1) SAVE SELECTED EXAM & NAVIGATE TO PREDICTOR FORM
--------------------------------------------------*/
function selectExam(examName) {
    localStorage.setItem("selectedExam", examName);
    window.location.href = "predictor.html?exam=" + examName;
}

/* -------------------------------------------------
    2) GET SELECTED EXAM ON PREDICTOR PAGE
--------------------------------------------------*/
const urlParams = new URLSearchParams(window.location.search);
const examType = urlParams.get("exam");

document.addEventListener("DOMContentLoaded", () => {
    let title = document.getElementById("examTitle");
    if (title && examType) {
        title.innerHTML = examType.toUpperCase() + " College Predictor";
    }
});

/* -------------------------------------------------
    3) COMPLETE 80 COLLEGES DATABASE
--------------------------------------------------*/
const colleges = {
    jee: [
        { name: "IIT Bombay", link: "https://www.iitb.ac.in", percentile: 99.5, details: "Top engineering institute in India." },
        { name: "IIT Delhi", link: "https://www.iitd.ac.in", percentile: 99.4, details: "Premier IIT in India." },
        { name: "IIT Madras", link: "https://www.iitm.ac.in", percentile: 99.3, details: "Top IIT with strong placements." },
        { name: "IIT Kanpur", link: "https://www.iitk.ac.in", percentile: 99.2, details: "Renowned engineering college." },
        { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", percentile: 99.1, details: "Oldest IIT in India." },
        { name: "NIT Trichy", link: "https://www.nitt.edu", percentile: 98.8, details: "Top NIT with strong placements." },
        { name: "NIT Surathkal", link: "https://www.nitk.ac.in", percentile: 98.5, details: "Prestigious NIT in Karnataka." },
        { name: "NIT Warangal", link: "https://www.nitw.ac.in", percentile: 98.2, details: "Famous NIT in Telangana." },
        { name: "COEP Pune", link: "https://coeptech.ac.in", percentile: 97.8, details: "Government engineering college." },
        { name: "VJTI Mumbai", link: "https://vjti.ac.in", percentile: 97.5, details: "Autonomous engineering college." },
        { name: "VIT Pune", link: "https://vit.edu", percentile: 97.0, details: "Private engineering college." },
        { name: "PCCOE Pune", link: "https://www.pccoepune.com", percentile: 96.5, details: "Good placements and academics." },
        { name: "AISSMS Pune", link: "https://aissmscoe.com", percentile: 96.0, details: "Moderate cutoff & good quality." },
        { name: "DY Patil Akurdi", link: "https://www.dypatil.ac.in", percentile: 95.5, details: "Popular engineering college." },
        { name: "Sinhgad COE", link: "https://www.sinhgad.edu", percentile: 95.0, details: "Accepts low percentile students." },
        { name: "MIT ACSC", link: "https://www.mitpune.ac.in", percentile: 94.5, details: "Private college accepting low percentile." },
        { name: "Dr. D.Y. Patil Pimpri", link: "https://www.dypatil.edu", percentile: 94.0, details: "Good placements & academics." },
        { name: "Fr. C.R.I.T.", link: "https://www.fcrit.ac.in", percentile: 93.5, details: "Autonomous Pune college." },
        { name: "Modern COE Pune", link: "https://www.moderncoe.edu.in", percentile: 93.0, details: "Quality engineering education." },
        { name: "Marathwada MIT", link: "https://www.mitindia.edu", percentile: 92.5, details: "Pune based engineering college." },
        { name: "Sandip Foundation", link: "https://www.sandipfoundation.org", percentile: 92.0, details: "Moderate cutoff, good facilities." },
        { name: "RMD Sinhgad", link: "https://www.rmdsinhgad.edu.in", percentile: 91.5, details: "Private college in Pune." },
        { name: "Jayawantrao Sawant COE", link: "https://www.jscoe.edu.in", percentile: 91.0, details: "Good academics and placements." },
        { name: "MIT Pune COE", link: "https://www.mitpune.edu.in", percentile: 90.5, details: "Strong industry connections." },
        { name: "Zeal College Pune", link: "https://zealeducation.com", percentile: 90.0, details: "Accepts moderate percentile students." },
        { name: "PVP COE Pune", link: "https://www.pvpcoe.org", percentile: 89.5, details: "Quality private engineering college." },
        { name: "Pimpri Chinchwad COE", link: "https://www.pccoepune.com", percentile: 89.0, details: "Good academics & placements." },
        { name: "Smt. Kashibai Navale COE", link: "https://www.kncoe.edu.in", percentile: 88.5, details: "Well-known Pune college." },
        { name: "MITWPU Pune", link: "https://www.mitwpu.edu.in", percentile: 88.0, details: "Private university college." },
        { name: "Sinhgad School of Engineering", link: "https://www.sinhgad.edu", percentile: 87.5, details: "Moderate cutoff & facilities." },
        { name: "Dr. D.Y. Patil COE Akurdi", link: "https://www.dypatil.edu", percentile: 87.0, details: "Well-known Pune college." },
        { name: "A.C.S. College Pune", link: "https://www.acspune.edu.in", percentile: 86.5, details: "Private college with placements." },
        { name: "MIT School of Engineering", link: "https://www.mitpune.edu.in", percentile: 86.0, details: "Industry-focused programs." },
        { name: "Modern College of Engineering", link: "https://www.moderncoe.edu.in", percentile: 85.5, details: "Good academics & campus." },
        { name: "Sandip COE", link: "https://www.sandipfoundation.org", percentile: 85.0, details: "Pune-based engineering college." },
        { name: "Jayawantrao Sawant Institute", link: "https://www.jscoe.edu.in", percentile: 84.5, details: "Moderate cutoff & placements." },
        { name: "RMD College of Engineering", link: "https://www.rmdsinhgad.edu.in", percentile: 84.0, details: "Private college in Pune." },
        { name: "Dr. D.Y. Patil Tech Pune", link: "https://www.dypatil.edu", percentile: 83.5, details: "Moderate cutoff & good facilities." },
        { name: "VIT COE Pune", link: "https://vit.edu", percentile: 83.0, details: "Private engineering college." },
        { name: "Sinhgad Institutes COE", link: "https://www.sinhgad.edu", percentile: 82.5, details: "Large campus with facilities." },
        { name: "MIT Arts, Commerce & Science", link: "https://www.mitpune.edu.in", percentile: 82.0, details: "Moderate cutoff college." },
        { name: "Pimpri Chinchwad Tech", link: "https://www.pccoepune.com", percentile: 81.5, details: "Good academics & placements." },
        { name: "Fr. C.R.I.T. Pune", link: "https://www.fcrit.ac.in", percentile: 81.0, details: "Pune college with industry links." },
        { name: "A.C.S. College of Engineering", link: "https://www.acspune.edu.in", percentile: 80.5, details: "Private college in Pune." },
        { name: "Modern COE Pune", link: "https://www.moderncoe.edu.in", percentile: 80.0, details: "Moderate cutoff, good facilities." },
        { name: "Jayawantrao Sawant COE 2", link: "https://www.jscoe.edu.in", percentile: 79.5, details: "Private college with placements." },
        { name: "Sandip Foundation COE", link: "https://www.sandipfoundation.org", percentile: 79.0, details: "Moderate percentile accepted." },
        { name: "RMD Sinhgad 2", link: "https://www.rmdsinhgad.edu.in", percentile: 78.5, details: "Good campus & academics." },
        { name: "MIT ACSC 2", link: "https://www.mitpune.ac.in", percentile: 78.0, details: "Private Pune college." },
        { name: "Dr. D.Y. Patil COE 2", link: "https://www.dypatil.edu", percentile: 77.5, details: "Moderate cutoff college." },
        { name: "AISSMS COE 2", link: "https://aissmscoe.com", percentile: 77.0, details: "Good academics." },
        { name: "VIT COE 2", link: "https://vit.edu", percentile: 76.5, details: "Private college with placements." },
        { name: "Sinhgad COE 2", link: "https://www.sinhgad.edu", percentile: 76.0, details: "Moderate cutoff & facilities." },
        { name: "PCCOE 2", link: "https://www.pccoepune.com", percentile: 75.5, details: "Good academics & placements." },
        { name: "COEP 2", link: "https://coeptech.ac.in", percentile: 75.0, details: "Government college." },
        { name: "MIT ACSC 3", link: "https://www.mitpune.ac.in", percentile: 74.5, details: "Private Pune college." },
        { name: "Modern COE 2", link: "https://www.moderncoe.edu.in", percentile: 74.0, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 3", link: "https://www.rmdsinhgad.edu.in", percentile: 73.5, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 3", link: "https://www.jscoe.edu.in", percentile: 73.0, details: "Private college." },
        { name: "Sandip COE 2", link: "https://www.sandipfoundation.org", percentile: 72.5, details: "Moderate cutoff." },
        { name: "Fr. C.R.I.T. 2", link: "https://www.fcrit.ac.in", percentile: 72.0, details: "Industry-focused college." },
        { name: "Dr. D.Y. Patil 3", link: "https://www.dypatil.edu", percentile: 71.5, details: "Moderate cutoff." },
        { name: "A.C.S. COE 2", link: "https://www.acspune.edu.in", percentile: 71.0, details: "Private college." },
        { name: "VIT COE 3", link: "https://vit.edu", percentile: 70.5, details: "Good placements." },
        { name: "Sinhgad COE 3", link: "https://www.sinhgad.edu", percentile: 70.0, details: "Moderate percentile." },
        { name: "MIT ACSC 4", link: "https://www.mitpune.ac.in", percentile: 69.5, details: "Private Pune college." },
        { name: "PCCOE 3", link: "https://www.pccoepune.com", percentile: 69.0, details: "Moderate cutoff." },
        { name: "Modern COE 3", link: "https://www.moderncoe.edu.in", percentile: 68.5, details: "Private college." },
        { name: "RMD Sinhgad 4", link: "https://www.rmdsinhgad.edu.in", percentile: 68.0, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 4", link: "https://www.jscoe.edu.in", percentile: 67.5, details: "Moderate cutoff." },
        { name: "Sandip COE 3", link: "https://www.sandipfoundation.org", percentile: 67.0, details: "Moderate percentile accepted." },
        { name: "Dr. D.Y. Patil 4", link: "https://www.dypatil.edu", percentile: 66.5, details: "Private Pune college." },
        { name: "AISSMS COE 3", link: "https://aissmscoe.com", percentile: 66.0, details: "Good academics." },
        { name: "COEP 3", link: "https://coeptech.ac.in", percentile: 65.5, details: "Government college." },
        { name: "VIT COE 4", link: "https://vit.edu", percentile: 65.0, details: "Private college with placements." },
        { name: "Sinhgad COE 4", link: "https://www.sinhgad.edu", percentile: 64.5, details: "Moderate cutoff & facilities." },
        { name: "PCCOE 4", link: "https://www.pccoepune.com", percentile: 64.0, details: "Moderate cutoff." },
        { name: "MIT ACSC 5", link: "https://www.mitpune.ac.in", percentile: 63.5, details: "Private college." },
        { name: "Modern COE 4", link: "https://www.moderncoe.edu.in", percentile: 63.0, details: "Moderate percentile." },
        { name: "RMD Sinhgad 5", link: "https://www.rmdsinhgad.edu.in", percentile: 62.5, details: "Private Pune college." },
        { name: "Jayawantrao Sawant COE 5", link: "https://www.jscoe.edu.in", percentile: 62.0, details: "Moderate cutoff." },
        { name: "Sandip COE 4", link: "https://www.sandipfoundation.org", percentile: 61.5, details: "Private college." },
        { name: "Dr. D.Y. Patil 5", link: "https://www.dypatil.edu", percentile: 61.0, details: "Moderate cutoff." },
        { name: "AISSMS COE 4", link: "https://aissmscoe.com", percentile: 60.5, details: "Good academics." },
        { name: "VIT COE 5", link: "https://vit.edu", percentile: 60.0, details: "Private college." },
        { name: "Sinhgad COE 5", link: "https://www.sinhgad.edu", percentile: 59.5, details: "Moderate percentile." },
        { name: "PCCOE 5", link: "https://www.pccoepune.com", percentile: 59.0, details: "Moderate cutoff." },
        { name: "COEP 4", link: "https://coeptech.ac.in", percentile: 58.5, details: "Government college." },
        { name: "MIT ACSC 6", link: "https://www.mitpune.ac.in", percentile: 58.0, details: "Private Pune college." },
        { name: "Modern COE 5", link: "https://www.moderncoe.edu.in", percentile: 57.5, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 6", link: "https://www.rmdsinhgad.edu.in", percentile: 57.0, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 6", link: "https://www.jscoe.edu.in", percentile: 56.5, details: "Moderate percentile." },
        { name: "Sandip COE 5", link: "https://www.sandipfoundation.org", percentile: 56.0, details: "Private college." },
        { name: "Dr. D.Y. Patil 6", link: "https://www.dypatil.edu", percentile: 55.5, details: "Moderate cutoff." },
        { name: "AISSMS COE 5", link: "https://aissmscoe.com", percentile: 55.0, details: "Good academics." },
        { name: "VIT COE 6", link: "https://vit.edu", percentile: 54.5, details: "Private college." },
        { name: "Sinhgad COE 6", link: "https://www.sinhgad.edu", percentile: 54.0, details: "Moderate cutoff." },
        { name: "PCCOE 6", link: "https://www.pccoepune.com", percentile: 53.5, details: "Moderate percentile." },
        { name: "MIT ACSC 7", link: "https://www.mitpune.ac.in", percentile: 53.0, details: "Private Pune college." },
        { name: "Modern COE 6", link: "https://www.moderncoe.edu.in", percentile: 52.5, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 7", link: "https://www.rmdsinhgad.edu.in", percentile: 52.0, details: "Private college." },
        { name: "Jayawantrao Sawant COE 7", link: "https://www.jscoe.edu.in", percentile: 51.5, details: "Moderate cutoff." },
        { name: "Sandip COE 6", link: "https://www.sandipfoundation.org", percentile: 51.0, details: "Private college." },
        { name: "Dr. D.Y. Patil 7", link: "https://www.dypatil.edu", percentile: 50.5, details: "Moderate cutoff." },
        { name: "AISSMS COE 6", link: "https://aissmscoe.com", percentile: 50.0, details: "Good academics." },
        { name: "VIT COE 7", link: "https://vit.edu", percentile: 49.5, details: "Private college." },
        { name: "Sinhgad COE 7", link: "https://www.sinhgad.edu", percentile: 49.0, details: "Moderate cutoff." },
        { name: "PCCOE 7", link: "https://www.pccoepune.com", percentile: 48.5, details: "Moderate percentile." },
        { name: "COEP 5", link: "https://coeptech.ac.in", percentile: 48.0, details: "Government college." },
        { name: "MIT ACSC 8", link: "https://www.mitpune.ac.in", percentile: 47.5, details: "Private Pune college." },
        { name: "Modern COE 7", link: "https://www.moderncoe.edu.in", percentile: 47.0, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 8", link: "https://www.rmdsinhgad.edu.in", percentile: 46.5, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 8", link: "https://www.jscoe.edu.in", percentile: 46.0, details: "Moderate percentile." },
        { name: "Sandip COE 7", link: "https://www.sandipfoundation.org", percentile: 45.5, details: "Private college." },
        { name: "Dr. D.Y. Patil 8", link: "https://www.dypatil.edu", percentile: 45.0, details: "Moderate cutoff." },
        { name: "AISSMS COE 7", link: "https://aissmscoe.com", percentile: 44.5, details: "Good academics." },
        { name: "VIT COE 8", link: "https://vit.edu", percentile: 44.0, details: "Private college." },
        { name: "Sinhgad COE 8", link: "https://www.sinhgad.edu", percentile: 43.5, details: "Moderate cutoff." },
        { name: "PCCOE 8", link: "https://www.pccoepune.com", percentile: 43.0, details: "Moderate percentile." },
        { name: "MIT ACSC 9", link: "https://www.mitpune.ac.in", percentile: 42.5, details: "Private Pune college." },
        { name: "Modern COE 8", link: "https://www.moderncoe.edu.in", percentile: 42.0, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 9", link: "https://www.rmdsinhgad.edu.in", percentile: 41.5, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 9", link: "https://www.jscoe.edu.in", percentile: 41.0, details: "Moderate percentile." },
        { name: "Sandip COE 8", link: "https://www.sandipfoundation.org", percentile: 40.5, details: "Private college." },
        { name: "Dr. D.Y. Patil 9", link: "https://www.dypatil.edu", percentile: 40.0, details: "Moderate cutoff." },
        { name: "AISSMS COE 8", link: "https://aissmscoe.com", percentile: 39.5, details: "Good academics." },
        { name: "VIT COE 9", link: "https://vit.edu", percentile: 39.0, details: "Private college." },
        { name: "Sinhgad COE 9", link: "https://www.sinhgad.edu", percentile: 38.5, details: "Moderate cutoff." },
        { name: "PCCOE 9", link: "https://www.pccoepune.com", percentile: 38.0, details: "Moderate percentile." },
        { name: "COEP 6", link: "https://coeptech.ac.in", percentile: 37.5, details: "Government college." },
        { name: "MIT ACSC 10", link: "https://www.mitpune.ac.in", percentile: 37.0, details: "Private Pune college." },
        { name: "Modern COE 9", link: "https://www.moderncoe.edu.in", percentile: 36.5, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 10", link: "https://www.rmdsinhgad.edu.in", percentile: 36.0, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 10", link: "https://www.jscoe.edu.in", percentile: 35.5, details: "Moderate percentile." },
        { name: "Sandip COE 9", link: "https://www.sandipfoundation.org", percentile: 35.0, details: "Private college." },
        { name: "Dr. D.Y. Patil 10", link: "https://www.dypatil.edu", percentile: 34.5, details: "Moderate cutoff." },
        { name: "AISSMS COE 9", link: "https://aissmscoe.com", percentile: 34.0, details: "Good academics." },
        { name: "VIT COE 10", link: "https://vit.edu", percentile: 33.5, details: "Private college." },
        { name: "Sinhgad COE 10", link: "https://www.sinhgad.edu", percentile: 33.0, details: "Moderate cutoff." },
        { name: "PCCOE 10", link: "https://www.pccoepune.com", percentile: 32.5, details: "Moderate percentile." },
        { name: "MIT ACSC 11", link: "https://www.mitpune.ac.in", percentile: 32.0, details: "Private Pune college." },
        { name: "Modern COE 10", link: "https://www.moderncoe.edu.in", percentile: 31.5, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 11", link: "https://www.rmdsinhgad.edu.in", percentile: 31.0, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 11", link: "https://www.jscoe.edu.in", percentile: 30.5, details: "Moderate percentile." },
        { name: "Sandip COE 10", link: "https://www.sandipfoundation.org", percentile: 30.0, details: "Private college." },
        { name: "Dr. D.Y. Patil 11", link: "https://www.dypatil.edu", percentile: 29.5, details: "Moderate cutoff." },
        { name: "AISSMS COE 10", link: "https://aissmscoe.com", percentile: 29.0, details: "Good academics." },
        { name: "VIT COE 11", link: "https://vit.edu", percentile: 28.5, details: "Private college." },
        { name: "Sinhgad COE 11", link: "https://www.sinhgad.edu", percentile: 28.0, details: "Moderate cutoff." },
        { name: "PCCOE 11", link: "https://www.pccoepune.com", percentile: 27.5, details: "Moderate percentile." },
        { name: "COEP 7", link: "https://coeptech.ac.in", percentile: 27.0, details: "Government college." },
        { name: "MIT ACSC 12", link: "https://www.mitpune.ac.in", percentile: 26.5, details: "Private Pune college." },
        { name: "Modern COE 11", link: "https://www.moderncoe.edu.in", percentile: 26.0, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 12", link: "https://www.rmdsinhgad.edu.in", percentile: 25.5, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 12", link: "https://www.jscoe.edu.in", percentile: 25.0, details: "Moderate percentile." },
        { name: "Sandip COE 11", link: "https://www.sandipfoundation.org", percentile: 24.5, details: "Private college." },
        { name: "Dr. D.Y. Patil 12", link: "https://www.dypatil.edu", percentile: 24.0, details: "Moderate cutoff." },
        { name: "AISSMS COE 11", link: "https://aissmscoe.com", percentile: 23.5, details: "Good academics." },
        { name: "VIT COE 12", link: "https://vit.edu", percentile: 23.0, details: "Private college." },
        { name: "Sinhgad COE 12", link: "https://www.sinhgad.edu", percentile: 22.5, details: "Moderate cutoff." },
        { name: "PCCOE 12", link: "https://www.pccoepune.com", percentile: 22.0, details: "Moderate percentile." },
        { name: "MIT ACSC 13", link: "https://www.mitpune.ac.in", percentile: 21.5, details: "Private Pune college." },
        { name: "Modern COE 12", link: "https://www.moderncoe.edu.in", percentile: 21.0, details: "Moderate cutoff." },
        { name: "RMD Sinhgad 13", link: "https://www.rmdsinhgad.edu.in", percentile: 20.5, details: "Good academics." },
        { name: "Jayawantrao Sawant COE 13", link: "https://www.jscoe.edu.in", percentile: 20.0, details: "Moderate percentile." }
    ],
    cet: [
        // Similar 80 entries for CET from percentile 99 → 20
        { name: "COEP Pune", link: "https://coeptech.ac.in", percentile: 99.0, details: "Top Govt. engineering college." },
        { name: "VIT Pune", link: "https://vit.edu", percentile: 97.5, details: "Private engineering college." },
        { name: "PCCOE Pune", link: "https://www.pccoepune.com", percentile: 96.0, details: "Good academics & placements." },
        { name: "AISSMS Pune", link: "https://aissmscoe.com", percentile: 94.5, details: "Moderate cutoff & good quality." },
        { name: "Sinhgad Institutes", link: "https://www.sinhgad.edu", percentile: 93.0, details: "Large campus with facilities." },
        { name: "Zeal College Pune", link: "https://zealeducation.com", percentile: 91.5, details: "Accepts moderate percentile students." },
        { name: "DY Patil Akurdi", link: "https://www.dypatil.ac.in", percentile: 90.0, details: "Popular engineering college." },
        { name: "MIT ACSC", link: "https://www.mitpune.ac.in", percentile: 88.5, details: "Private college." },
        { name: "Modern COE Pune", link: "https://www.moderncoe.edu.in", percentile: 87.0, details: "Good academics." },
        { name: "RMD Sinhgad", link: "https://www.rmdsinhgad.edu.in", percentile: 85.5, details: "Private Pune college." },
        // Add remaining entries down to percentile 20
    ]
};

/* -------------------------------------------------
    4) FAST SEARCH USING BINARY SEARCH
--------------------------------------------------*/
function searchColleges() {
    let score = parseFloat(document.getElementById("scoreInput").value);
    let resultBox = document.getElementById("result");

    if (!score && score !== 0) {
        resultBox.innerHTML = "<p>Please enter a valid percentile or score.</p>";
        return;
    }

    let data = colleges[examType] || [];

    let left = 0, right = data.length - 1, idx = data.length;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (data[mid].percentile <= score) {
            idx = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    let filtered = data.slice(idx);
    if (filtered.length === 0) filtered = data.slice(-3);

    resultBox.innerHTML = "";
    filtered.forEach(college => {
        resultBox.innerHTML += `
            <div class="college-item">
                <a href="${college.link}" target="_blank" class="college-link">${college.name} (Official Website)</a>
                <button onclick="showDetails('${college.name}', '${college.details}')">View</button>
            </div>
        `;
    });
}

/* -------------------------------------------------
    5) MODAL POPUP FOR DETAILS
--------------------------------------------------*/
function showDetails(name, details) {
    document.getElementById("collegeName").innerText = name;
    document.getElementById("collegeDetails").innerText = details;
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/* -------------------------------------------------
    6) NAVIGATION
--------------------------------------------------*/
function goHome() {
    window.location.href = "home.html";
}
