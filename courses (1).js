// Courses, times and venues for Levels 100 - 400.
// Source: Koforidua Technical University, 1st semester regular teaching timetable, 2026/2027.
// Each line is one course. To change a time, venue or lecturer, edit that line and save.
// "days" use full day names, times are 24-hour (HH:MM). "groups" is the class group (A, B, ...) the session is for.
// "flex": true means no fixed class time or venue (project / internship / rotation).
export const LEVELS = ["100", "200", "300", "400"];
export const SEMESTER = "First Semester 2026/2027";
export const COURSES = {
 "100": {
  "Advance Fashion Certificate II": [
   {"key":"FTC114","code":"FTC/FTA 114","title":"Millinery and Accessories","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FIC123","code":"FIC 123","title":"Integrated Science","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP112","code":"ETP 112","title":"Entrepreneurship","lecturer":"Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FMC111","code":"FMC 111","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FCC126","code":"FCC 126","title":"English","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC242","code":"FTC 242","title":"Social Studies","lecturer":"Michael Atakro","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA125","code":"FTA 125 / FTC 125","title":"Fashion Design Processes","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA116","code":"FTA/FTC 116","title":"Safety Tools and Equipment","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA123","code":"FTA 123 / FTC 123","title":"Garment Construction Theory","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"FTA112P","code":"FTA/FTC 112","title":"Garment Construction Practical","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"BM 201(SMS COMP. LAB.)","groups":[]}],"flex":false},
   {"key":"FTA131","code":"FTA/FTC 131","title":"Pattern Drafting and Adaptation","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"08:00","end":"11:00","venue":"SGS LR 3","groups":[]}],"flex":false},
   {"key":"FTA118","code":"FTA/FTC 118","title":"Textiles","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA117","code":"FTA/FTC 117","title":"Tailoring","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Friday"],"start":"17:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false}
  ],
  "B.Tech Accountancy": [
   {"key":"CCLT101","code":"CCLT 101","title":"Intro to Info. Tech","lecturer":"Mr. Solomon Anab","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BACF103","code":"BACF 103","title":"Micro Economics","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BACF107","code":"BACF 107","title":"Business Law","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BACF105","code":"BACF 105","title":"Business Mathematics","lecturer":"Mr. Emmanuel Frimpong","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BACF111","code":"BACF 111","title":"Logic and Critical Thinking","lecturer":"Dr. Kwame Okyere Andoh","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BACF101","code":"BACF 101","title":"Principles of Financial Accounting I","lecturer":"Dr. Francis Ameyaw","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS F5","groups":[]}],"flex":false}
  ],
  "B.Tech Artificial Intelligence and Robotics": [
   {"key":"BAIR109","code":"BAIR 109","title":"Computer Application","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"BAIR105","code":"BAIR 105","title":"Fundamentals of Programming","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"COMP. LAB 2","groups":[]}],"flex":false},
   {"key":"BAIR111","code":"BAIR 111","title":"Linear Algebra for AI and Robotics","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"BAIR103","code":"BAIR 103","title":"Introduction to Artificial Intelligence and Robotics Dr. Asare Justice Williams","lecturer":"","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Trigonometry and Calculus","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"CCB 201","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies for Development","lecturer":"Dr. . Edward Asante","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BAIR107","code":"BAIR 107","title":"Introduction to Computer Hardware","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 110","groups":[]}],"flex":false}
  ],
  "B.Tech Automotive Engineering": [
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":["A","B"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Tuesday"],"start":"17:00","end":"19:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Engineering Drawing I","lecturer":"Mr. Emmanuel Duodu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"11:00","venue":"SGS S4","groups":["A","B"]}],"flex":false},
   {"key":"MATH151","code":"MATH 151","title":"Algebra","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS S2","groups":["A","B"]}],"flex":false},
   {"key":"AME155","code":"AME 155","title":"Introduction to Vehicle Servicing","lecturer":"Mr. Emmanuel Duod","sessions":[{"days":["Thursday"],"start":"06:00","end":"12:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"AME153","code":"AME 153","title":"Introduction to Engine Servicing","lecturer":"Mr. Mattheew Monyo","sessions":[{"days":["Thursday"],"start":"15:00","end":"20:00","venue":"SGS S4","groups":["A","B"]}],"flex":false},
   {"key":"AME157","code":"AME 157","title":"Introduction to Electrical Systems Servicing","lecturer":"Mr. Mattheew Monyo","sessions":[{"days":["Friday"],"start":"06:00","end":"11:00","venue":"SGS S4","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Biomedical Engineering": [
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"BME109","code":"BME 109","title":"Biology for Engineers","lecturer":"Mr. Swallah Suraka","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"SGS S4","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 002","groups":["A"]}],"flex":false},
   {"key":"MTH101","code":"MTH 101","title":"Matrices and Calculus","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME111","code":"BME 111","title":"Basic Electronics Circuit Theory","lecturer":"Mr. Felix Ofosuhene Djan","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME101","code":"BME 101","title":"Engineering Physics","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME105","code":"BME 105","title":"Chemistry","lecturer":"Dr. Mary Wilson","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME103","code":"BME 103","title":"Engineering Physics LAB","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"BME113","code":"BME 113","title":"Basics Electronic Engineering LAB","lecturer":"Mr. Emmanuel Nartey","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (BST)": [
   {"key":"ENGL157","code":"ENGL 157","title":"Communication Skills I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BTC103","code":"BTC 103","title":"Introduction of Computers and Applications","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BST105","code":"BST 105","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BST101","code":"BST 101","title":"Introduction to Building Services","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"ARCH101","code":"ARCH 101","title":"Design Communication","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"BST103","code":"BST 103","title":"Construction Technology I","lecturer":"","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 110","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (CTM)": [
   {"key":"CTM103","code":"CTM 103","title":"Soils and Foundation Systems","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BTC105","code":"BTC 105","title":"Introduction to Economics","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"ENGL157","code":"ENGL 157","title":"Communication Skills I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"CTM101","code":"CTM 101","title":"Materials Elements of Building","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"ARCH101","code":"ARCH 101","title":"Design Communication","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"BTC103","code":"BTC 103","title":"Introduction of Computers and Applications","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTC107P","code":"BTC 107","title":"Principles of Land Surveying Practicals","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"BTC101","code":"BTC 101","title":"Introduction to the Construction Industry","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BTC107","code":"BTC 107","title":"Principles of Land Surveying","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S1","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (QSCP)": [
   {"key":"CTM103","code":"CTM 103","title":"Soils and Foundation Systems","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BTC105","code":"BTC 105","title":"Introduction to Economics","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"ENGL157","code":"ENGL 157","title":"Communication Skills I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"CTM101","code":"CTM 101","title":"Materials Elements of Building","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"ARCH101","code":"ARCH 101","title":"Design Communication","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"BTC103","code":"BTC 103","title":"Introduction of Computers and Applications","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTC107P","code":"BTC 107","title":"Principles of Land Surveying Practicals","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"BTC101","code":"BTC 101","title":"Introduction to the Construction Industry","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BTC107","code":"BTC 107","title":"Principles of Land Surveying","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S1","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (Real Estate)": [
   {"key":"REM103","code":"REM 103","title":"Law of Tort","lecturer":"Mr. Gideon Tettey Tetteh","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BTC105","code":"BTC 105","title":"Introduction to Economics","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS T1","groups":["A"]}],"flex":false},
   {"key":"ENGL157","code":"ENGL 157","title":"Communication Skills I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BTC103","code":"BTC 103","title":"Introduction of Computers and Applications","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"REM107","code":"REM 107","title":"Financial Mathematics I","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"REM105","code":"REM 105","title":"Introduction to GPS and Mapping","lecturer":"Mr. Ishmael Bekoe","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BTC101","code":"BTC 101","title":"Introduction to the Construction Industry","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"REM101","code":"REM 101","title":"Introduction to Real Estate Industry","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AS 107","groups":["A"]}],"flex":false}
  ],
  "B.Tech Civil Engineering": [
   {"key":"CEB101","code":"CEB 101","title":"Civil Engineering Materials","lecturer":"Mr. Kwame A.O. Agyekum","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Complex Number and Calculus","lecturer":"Mr. Adubofour Frimpong","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"EEE111","code":"EEE 111","title":"Applied Electricity","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"MCE107","code":"MCE 107","title":"Basic Mechanics of Machines","lecturer":"Mr. Shadrak Osei Brew","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"MCE155","code":"MCE 155","title":"Introduction to Engineering Drawing I","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"SGS F1","groups":["A","B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"SGS F1","groups":["A","B"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Introduction to Information Technology","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Computer Science": [
   {"key":"BCS109","code":"BCS 109","title":"Computer Application","lecturer":"Mr. Mark Offei","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BCS107","code":"BCS 107","title":"Algebra","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Monday"],"start":"16:00","end":"19:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BCS105","code":"BCS 105","title":"Fundamentals of Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"ECONS101","code":"ECONS 101","title":"Element of Economics Economics","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BCS103","code":"BCS 103","title":"Introduction to Programming","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"COMP. LAB 1","groups":[]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"COMP. LAB 1","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"CCB 201","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies for Development","lecturer":"Dr. . Edward Asante","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BCS101","code":"BCS 101","title":"Introduction to Computer Science and IT","lecturer":"Dr. Sarah Dsane","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 002","groups":[]}],"flex":false}
  ],
  "B.Tech Electrical & Electronics Engineering": [
   {"key":"BEEE157P","code":"BEEE 157","title":"Engineering Practical I","lecturer":"Solomon Nyarko","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"ELECT. ENG. LAB","groups":["A"]},{"days":["Monday"],"start":"13:00","end":"16:00","venue":"ELECT. ENG. LAB","groups":["B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Solomon Ernest Mensah","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS T4","groups":["B"]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"CCB 101","groups":["A"]}],"flex":false},
   {"key":"BEEE121","code":"BEEE 121","title":"Basic Electronics","lecturer":"Mr. Emmanuel Asare","sessions":[{"days":["Wednesday"],"start":"08:00","end":"11:00","venue":"AD 205","groups":["B"]},{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"CCB 101","groups":["A"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Algebra","lecturer":"Dr. Boakye Agyemang","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"CCB 101","groups":["A"]},{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"AD 205","groups":["B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"CCB 101","groups":["A"]},{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":["B"]}],"flex":false},
   {"key":"BEEE161","code":"BEEE 161","title":"Measurement and Instrumentation","lecturer":"Akua Achiaa","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AD 205","groups":["B"]},{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE133","code":"BEEE 133","title":"Electrical Engineering Drawing","lecturer":"Richard Mensah","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS F3","groups":["A"]},{"days":["Friday"],"start":"13:00","end":"16:00","venue":"SGS T2","groups":["B"]}],"flex":false}
  ],
  "B.Tech Energy Systems Engineering": [
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":["A"]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Technical Drawing","lecturer":"","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"MATH151","code":"MATH 151","title":"Engineering Mathematics I","lecturer":"Mr. Maxwell Quaquah","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE151","code":"RENE 151","title":"Introduction to Energy Systems","lecturer":"Mr. Maxwell Quaquah","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE153","code":"RENE 153","title":"Electrical and Electronic Theories","lecturer":"Dr. Kofi Nyarko Ampaw","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"MCE161","code":"MCE 161","title":"Workshop Procedure and Practice","lecturer":"","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":["A"]}],"flex":false}
  ],
  "B.Tech Environmental Management Technology": [
   {"key":"ENMT105","code":"ENMT 105","title":"Basic Chemistry I","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":["A"]}],"flex":false},
   {"key":"ENMT101","code":"ENMT 101","title":"Introduction to Engineering Mathematics","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT103","code":"ENMT 103","title":"Fundamentals of Environmental Science","lecturer":"Dr. Linda Appiah Boamah","sessions":[{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"BCLT101","code":"BCLT 101","title":"Computer Aided Learning","lecturer":"","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"ENMT107","code":"ENMT 107","title":"Basic Biology I","lecturer":"Dr. Feizel Aryee","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT109","code":"ENMT 109","title":"Basic Physics I","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":["A"]}],"flex":false}
  ],
  "B.Tech Fashion & Textile": [
   {"key":"BFT107","code":"BFT 107","title":"Fundamental Skills , Processs and Safety Practice in the Workshop","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS LR 1","groups":["A","B"]}],"flex":false},
   {"key":"BFT105","code":"BFT 105","title":"Fashion Illustration","lecturer":"Mr. Mr. Samuel Osei Sarpong","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"AD 206","groups":["A","B"]}],"flex":false},
   {"key":"BFT113","code":"BFT 113","title":"Fashion Trend","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"AD 206","groups":["A","B"]}],"flex":false},
   {"key":"BFT111","code":"BFT 111","title":"Creative Design","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AD 2061","groups":["A","B"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Mark Offei","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false},
   {"key":"BFT109","code":"BFT 109","title":"Introduction to Textiles","lecturer":"Prof. Joseph Osei","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"AD 206","groups":["A","B"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Rev. Paul Baah","sessions":[{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"AD 206","groups":["A","B"]}],"flex":false},
   {"key":"BFT101","code":"BFT 101","title":"Introductio to Pattern Technology","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Thursday"],"start":"13:00","end":"16:00","venue":"SGS LR 3","groups":["A"]},{"days":["Thursday"],"start":"16:00","end":"19:00","venue":"SGS LR 3","groups":["B"]}],"flex":false},
   {"key":"BFT103","code":"BFT 103","title":"Introductio to Garment Technology","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Friday"],"start":"07:00","end":"10:00","venue":"SGS LR 2","groups":["A"]},{"days":["Friday"],"start":"13:00","end":"16:00","venue":"SGS LR 2","groups":["B"]}],"flex":false}
  ],
  "B.Tech Food Technology": [
   {"key":"PUS101","code":"PUS 101","title":"Purchasing , Costing and Control","lecturer":"Dr. Frank Frimpong Ofosu","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BFT151","code":"BFT 151","title":"Physics","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BFT111","code":"BFT 111","title":"Physical Chemistry","lecturer":"Mr. Nomolox S.kofi Adherr / Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BFT121","code":"BFT 121","title":"General Biology","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BFT141","code":"BFT 141","title":"Nutrition","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS S2","groups":[]}],"flex":false}
  ],
  "B.Tech Hospitality Management": [
   {"key":"BHT103P","code":"BHT 103","title":"Basic Food and Beverage Service Practical","lecturer":"Mrs. Grace Nartey / Ms. Juliana Ofosua Asante","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"Hospitality Kitchen","groups":[]}],"flex":false},
   {"key":"BHT101","code":"BHT 101","title":"Basic Food Production Operation","lecturer":"Mrs. Grace Owusu Gyasi / Ms. Barbara Addo-Kesse","sessions":[{"days":["Monday"],"start":"17:00","end":"19:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Rev. Paul Baah","sessions":[{"days":["Tuesday"],"start":"07:00","end":"09:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BHT105P","code":"BHT 105","title":"Introduction to Front Office Operations Practical","lecturer":"Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"FINE DINNING","groups":[]}],"flex":false},
   {"key":"BHT101P","code":"BHT 101","title":"Basic Food Production Operation Practical","lecturer":"Mrs. Grace Owusu Gyasi / Ms. Barbara Addo-Kesse","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"Hospitality Kitchen","groups":[]}],"flex":false},
   {"key":"BHT113","code":"BHT 113","title":"Sanitation, Safety and First Aid","lecturer":"Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BHT109","code":"BHT 109","title":"Introduction to Tourism and Hospitality","lecturer":"Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BHT111","code":"BHT 111","title":"Food Science","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BHT103","code":"BHT 103","title":"Basic Food and Beverage Service","lecturer":"Mrs. Grace Nartey / Ms. Juliana Ofosua Asante","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BHT105","code":"BHT 105","title":"Introduction to Front Office Operations","lecturer":"Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS T1","groups":[]}],"flex":false}
  ],
  "B.Tech Information Communication Technology (ICT)": [
   {"key":"ECONS101","code":"ECONS 101","title":"Element of Economics Economics","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["A","B"]},{"days":["Friday"],"start":"07:00","end":"09:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"ACT101","code":"ACT 101","title":"Principles of Accounting","lecturer":"Mr. Frank Ahiale","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AD 205","groups":["C","D"]},{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"SGS S1","groups":["A","B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies for Development","lecturer":"Dr. . Edward Asante","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["A","B"]},{"days":["Friday"],"start":"09:00","end":"11:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS T1","groups":["A","B"]},{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Samuel Tawiah","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"THIN CLIENT LAB","groups":["A","B"]},{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"BICT101","code":"BICT 101","title":"Introduction to Programming","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"COMP. LAB 1","groups":["A"]},{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"COMP. LAB 1","groups":["B"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Algebra","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AD 205","groups":["C","D"]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS S1","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Integrated Development Planning": [
   {"key":"PLC153","code":"PLC 153","title":"Quantitative Methods for Planners","lecturer":"Mr. Reuben Semevoh","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"AS 203","groups":[]}],"flex":false},
   {"key":"PLC158","code":"PLC 158","title":"Economics for Development","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"PLC156","code":"PLC 156","title":"Fundamentals of Planning","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"PLC151","code":"PLC 151","title":"Seminar I-Studio I","lecturer":"Site Planning And Design - Dr. Prince G. Aning-Agyei / Dr. Richard A. Azerigyik","sessions":[{"days":["Wednesday"],"start":"06:00","end":"12:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"SGS F4","groups":[]}],"flex":false}
  ],
  "B.Tech Marketing": [
   {"key":"BFRN101","code":"BFRN 101","title":"French I","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BTM101","code":"BTM 101","title":"Principles of Marketing","lecturer":"Dr. Bernice Gligah","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BTM107","code":"BTM 107","title":"Business Mathematics","lecturer":"","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"BTM105","code":"BTM 105","title":"Financial Accounting","lecturer":"Mr. Frank Ahiale","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BCLT101","code":"BCLT 101","title":"Computer Literacy I","lecturer":"Mr. Franklin A. Degadzor","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BTM103","code":"BTM 103","title":"Micro Economics","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AD 206","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Plant)": [
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"MCE155","code":"MCE 155","title":"Statics of Solid Machines","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"MAT151","code":"MAT 151","title":"Algebra","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"MCE165","code":"MCE 165","title":"Workshop Process and Practice I","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"MCE153","code":"MCE 153","title":"Thermodynamics","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"MCE163","code":"MCE 163","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS S3","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Production)": [
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"MCE155","code":"MCE 155","title":"Statics of Solid Machines","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"MAT151","code":"MAT 151","title":"Algebra","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"MCE165","code":"MCE 165","title":"Workshop Process and Practice I","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"MCE153","code":"MCE 153","title":"Thermodynamics","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"MCE163","code":"MCE 163","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS S3","groups":[]}],"flex":false}
  ],
  "B.Tech Mechatronics": [
   {"key":"MTR153","code":"MTR 153","title":"Engineering Drawing with CAD","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"MTR157","code":"MTR 157","title":"C/C++ Programming I","lecturer":"Simon Amonovi","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S4","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 002","groups":["A"]}],"flex":false},
   {"key":"MTR155","code":"MTR 155","title":"Statics of Solid Mechanics","lecturer":"Mr. Derrick Attoh Tettey","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"MTR159","code":"MTR 159","title":"Applied Electricity","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"MTR151","code":"MTR 151","title":"Algebra","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Friday"],"start":"14:00","end":"17:00","venue":"AS 205","groups":["A"]}],"flex":false}
  ],
  "B.Tech Medical Laboratory Technology": [
   {"key":"MLS119","code":"MLS 119","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"AD 205","groups":["C","D"]},{"days":["Friday"],"start":"10:00","end":"12:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"MLS111","code":"MLS 111","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"AD 203","groups":["C","D"]}],"flex":false},
   {"key":"MLS105","code":"MLS 105","title":"Physical and Inorganic Chemistry","lecturer":"Ms. Christiana Narkie Mensah","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"CCB 002","groups":["A","B"]},{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"MLS101","code":"MLS 101","title":"Quantitative Methods and Academic Writing","lecturer":"Ms. Mavis Adamki","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"CCB 002","groups":["A","B"]},{"days":["Friday"],"start":"13:00","end":"15:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"MLS107","code":"MLS 107","title":"Human Anatomy I","lecturer":"Mr. Daniel Kobina Okwan","sessions":[{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"CCB 002","groups":["A","B"]},{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"MLS113","code":"MLS 113","title":"Introduction to Medical Laboratory Science","lecturer":"Mr. Aaron Siaw Kwakye","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"AD 205","groups":["C","D"]},{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"MLS117","code":"MLS 117","title":"Medical Socialogy","lecturer":"Dr. Augustine Badu","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"MLS103","code":"MLS 103","title":"Biophysics","lecturer":"Mr. Seth Tenkorang Boateng","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"CCB 002","groups":["A","B"]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":["C","D"]}],"flex":false},
   {"key":"MLS115","code":"MLS 115","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AD 206","groups":["C","D"]},{"days":["Friday"],"start":"14:00","end":"16:00","venue":"THIN CLIENT LAB","groups":["A"]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"THIN CLIENT LAB","groups":["B"]}],"flex":false}
  ],
  "B.Tech Postharvest Technology": [
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS T1","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Comunication Skils I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"BM 203","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Tuesday"],"start":"13:00","end":"15:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BPH107","code":"BPH 107","title":"Introductory to Postharvest Technology","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"BFT111","code":"BFT 111","title":"Physical Chemistry","lecturer":"Mr. Nomolox S.kofi Adherr / Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BFT121","code":"BFT 121","title":"General Biology","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BPH111","code":"BPH 111","title":"Fundamental Physics","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"BPH105","code":"BPH 105","title":"General Mathematics","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"BPH109","code":"BPH 109","title":"Introduction to Crop Production","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"BM 206","groups":[]}],"flex":false}
  ],
  "B.Tech Procurement & Supply Science": [
   {"key":"BPS101","code":"BPS 101","title":"Quantitative Methods I","lecturer":"Mr. Reuben Semevoh","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPS115","code":"BPS 115","title":"French I","lecturer":"Mr. David Asante Danso","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPS111","code":"BPS 111","title":"Principles of Micro Economics","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPS107","code":"BPS 107","title":"Principles of Inventory Management","lecturer":"Dr. J.y Osei-Owusu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPS103","code":"BPS 103","title":"Procurement and Supply Science I","lecturer":"Prof. Isaac Toku Lomotey","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPSINTRODU8542","code":"","title":"BPS Introduction to Supply Relationship","lecturer":"Dr. Thomas Akrofi","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"AD 206","groups":[]}],"flex":false},
   {"key":"BPS109","code":"BPS 109","title":"Fundamentals of Computer I","lecturer":"Mr. Mark Offei","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BCOS113","code":"BCOS 113","title":"Communication Skills I","lecturer":"Rev. Paul Baah","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"AD 206","groups":[]}],"flex":false}
  ],
  "B.Tech Rehabilitation Engineering": [
   {"key":"RHE109","code":"RHE 109","title":"Physics","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"MTH101","code":"MTH 101","title":"Engineering Mathematics I","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE101","code":"RHE 101","title":"Introduction Human Biology","lecturer":"Mr. Swallah Suraka","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE103","code":"RHE 103","title":"Engineering Drawing with CAD","lecturer":"Mr. Samuel Tsibuah Assumang","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE105","code":"RHE 105","title":"Chemistry","lecturer":"Ms. Christiana Narkie Mensah","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"FE 325/326","groups":["A"]}],"flex":false}
  ],
  "B.Tech Secretaryship & Management Studies": [
   {"key":"BSM109","code":"BSM 109","title":"Business Economics","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"BSM107","code":"BSM 107","title":"Inntroduction to Secretarial French","lecturer":"Mr. David Asante Danso","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"BSM101","code":"BSM 101","title":"Basic Keyboarding","lecturer":"Mr. Isaac Kpabi","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"BM 201 (SMS COMP. LAB)","groups":[]},{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"BM 201 (SMS COMP. LAB)","groups":[]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Nana Yaw Ofori Gyasi","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BSM111","code":"BSM 111","title":"Fundamentals of Accounting","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"BSM113","code":"BSM 113","title":"Information Technology","lecturer":"Prof. Patricia Ghann","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"BSM105","code":"BSM 105","title":"English Syntax","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS S3","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"CCB 002","groups":[]}],"flex":false}
  ],
  "B.Tech Statistics": [
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS T1","groups":["A"]}],"flex":false}
  ],
  "B.Tech Sustainable Water and Sanitation Management": [
   {"key":"ENMT101","code":"ENMT 101","title":"Basic Soil Mechanics","lecturer":"Mr. Emmanuel Addo","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"EBMAT101","code":"EBMAT 101","title":"Algebra and Calculus","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Monday"],"start":"16:00","end":"19:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AD 205","groups":["A"]}],"flex":false},
   {"key":"BCLT101","code":"BCLT 101","title":"Computer Aided Learning","lecturer":"Dr. Feizel Aryee","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"ENMT103","code":"ENMT 103","title":"Fundamentals of Environmental Science","lecturer":"Dr. Linda Appiah Boamah","sessions":[{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT105","code":"ENMT 105","title":"Introduction to Environmental Chemistry","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"ENMT107","code":"ENMT 107","title":"Introduction to Environmental Technology","lecturer":"Mr. Stephen Tsike","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":["A"]}],"flex":false}
  ],
  "B.Tech Telecommunication Engineering": [
   {"key":"BTELP","code":"BTEL","title":"Practical Module I","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Monday"],"start":"08:00","end":"12:00","venue":"Mechatronics Lab","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S4","groups":["A"]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Engineering Drawing with CAD","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTEL173","code":"BTEL 173","title":"Environmental Studies","lecturer":"Mr. Stephen Tsike","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BTEL151","code":"BTEL 151","title":"Basic Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"BTEL407","code":"BTEL 407","title":"Telecommunication Network Planning and Design","lecturer":"Dr. Moses Torkudzor","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"BTEL153","code":"BTEL 153","title":"Applied Electricity","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"BTEL165","code":"BTEL 165","title":"Measurement and Instrumentation","lecturer":"Mr. Bright Kumah","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"MATH151","code":"MATH 151","title":"Algebra","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":["A"]}],"flex":false}
  ],
  "B.Tech Welding & Fabrication": [
   {"key":"WFE141","code":"WFE 141","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Monday"],"start":"10:00","end":"13:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"WFE131","code":"WFE 131","title":"Statics and Dynamics","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"WFE121","code":"WFE 121","title":"Thermodynamics","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"AS 203","groups":[]}],"flex":false},
   {"key":"MATH111","code":"MATH 111","title":"Differential Equation","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"AS 203","groups":[]}],"flex":false},
   {"key":"WFE151","code":"WFE 151","title":"Workshop Process and Practice","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"WFE161","code":"WFE 161","title":"Applied Electricity","lecturer":"Mr. Emmanuel Asare","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false}
  ],
  "BSc Public Administration": [
   {"key":"BPA105","code":"BPA 105","title":"Gender Studies","lecturer":"Ms. Mavis Ako","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"BPA109","code":"BPA 109","title":"Introduction to Business Mathematics","lecturer":"Prof. G.K. Abledu","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Collinson Colin Agbesi","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Nana Yaw Ofori Gyasi","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BPA107","code":"BPA 107","title":"Introduction to Economy of Ghana","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"CCB 002","groups":[]}],"flex":false}
  ],
  "CTC I": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"CTC151","code":"CTC 151","title":"Site Surveying","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"CTC165","code":"CTC 165","title":"Workshop Practice","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"CTC145","code":"CTC 145","title":"Technical Drawing","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"CTC197","code":"CTC 197","title":"Construction Materials","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"CTC111","code":"CTC 111","title":"Construction Practice","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"CTC123","code":"CTC 123","title":"Science and Calculation","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"BM 112","groups":[]}],"flex":false}
  ],
  "Catering Certificate II": [
   {"key":"LARGESCALE7FDFP","code":"","title":"Large Scale / Small Scale / F & B/ Food Prod (Practicals)","lecturer":"","sessions":[{"days":["Monday"],"start":"06:00","end":"20:00","venue":"Kitchen / Restaurant","groups":[]}],"flex":false},
   {"key":"HOS109","code":"HOS 109","title":"Hospitality Opeerations I","lecturer":"Mrs. Grace Selorm Nartey","sessions":[{"days":["Tuesday"],"start":"07:00","end":"09:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"FMC125","code":"FMC 125","title":"Mathematics","lecturer":"","sessions":[{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FIC123","code":"FIC 123","title":"Integrated Science","lecturer":"","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC126","code":"FTC 126","title":"Englsh Language","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"HOS111","code":"HOS 111","title":"Principles of Catering I","lecturer":"Ms. Barbara Addo-Kesse","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"HOS121","code":"HOS 121","title":"Culinary Terms","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"HOS112","code":"HOS 112","title":"Food Production I","lecturer":"Mrs. Grace Owusu Gyasi","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP112","code":"ETP 112","title":"Entrepreneurship","lecturer":"Eugene Oware Koranteng","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"FTC124","code":"FTC 124","title":"Social Studies","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"CLT102","code":"CLT 102","title":"Computer Literacy","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"BM 201(SMS COMP. LAB.)","groups":[]}],"flex":false}
  ],
  "DBA": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"DBA103","code":"DBA 103","title":"Introduction to Business","lecturer":"Ms. Mavis Ako","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"DBA105","code":"DBA 105","title":"Introduction to Business Law","lecturer":"Mr. Gideion Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"DBA101","code":"DBA 101","title":"Fundamentals of Management","lecturer":"Dr. Stella Kusi Somuah","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"DBA115","code":"DBA 115","title":"Modern English Structure and Usage I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"DBA107","code":"DBA 107","title":"Computer Fundamentals","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"BM 201 (SMS COMPUTER LAB)","groups":[]}],"flex":false},
   {"key":"DBA113","code":"DBA 113","title":"Principles of Marketing","lecturer":"Mr. Richard Amoasi","sessions":[{"days":["Friday"],"start":"11:00","end":"13:00","venue":"AS 105","groups":[]}],"flex":false}
  ],
  "DBS Accounting": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"DBS106A","code":"DBS 106A","title":"Office Practice Administration I","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]},{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS102A","code":"DBS 102A","title":"Accounting I","lecturer":"Mr. Eugene Osei Bonso","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"BM 206","groups":[]},{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false}
  ],
  "DBS Banking & Finance": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":[]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false}
  ],
  "DBS Entrepreneurship": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":[]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false}
  ],
  "DBS Information Technology": [
   {"key":"DBS106A","code":"DBS 106A","title":"Office Practice Administration I","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Monday","Tuesday"],"start":"06:00","end":"08:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"DBS110A","code":"DBS 110A","title":"Information Technology I","lecturer":"Mr. Mark Offei","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"SGS T3","groups":["A","B"]},{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false},
   {"key":"DBS111A","code":"DBS 111A","title":"Information Sysytems I","lecturer":"Mr. Mark Offei","sessions":[{"days":["Monday"],"start":"17:00","end":"19:00","venue":"SGS S4","groups":["A","B"]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS S4","groups":["A","B"]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":["A","B"]},{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"SGS F3","groups":["A","B"]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"SGS S2","groups":["A","B"]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":["A","B"]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":["A","B"]}],"flex":false}
  ],
  "DBS Management": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":[]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS113A","code":"DBS 113A","title":"Business Management I-Samuel Boadi","lecturer":"","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"SGS T2","groups":[]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"BM 201(SMS COMP. LAB)","groups":[]}],"flex":false}
  ],
  "DBS Marketing": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS108A","code":"DBS 108A","title":"Principles of Marketing I","lecturer":"Mr. Joy Manteaw","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"BM 208","groups":[]},{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":[]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false}
  ],
  "DBS Purchasing & Supply": [
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS T2","groups":[]},{"days":["Wednesday"],"start":"07:00","end":"09:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]},{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"DBS109A","code":"DBS 109A","title":"Stores Administration I","lecturer":"Mr. Frank Asare","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"10:00","end":"12:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS F4","groups":[]}],"flex":false}
  ],
  "DBS Secretaryship": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS101A","code":"DBS 101A","title":"Typing I","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Monday"],"start":"17:00","end":"19:00","venue":"Typing Pool","groups":[]},{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"Typing Pool","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Felix Darko","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"DBS106A","code":"DBS 106A","title":"Office Practice Administration I","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]},{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS107A","code":"DBS 107A","title":"Shorthand I","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"Typing Pool","groups":[]},{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"Typing Pool","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false}
  ],
  "DBS Statistics": [
   {"key":"DBS105A","code":"DBS 105A","title":"Law I","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS103A","code":"DBS 103A","title":"Business Communication I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"SGS T2","groups":[]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS112A","code":"DBS 112A","title":"Fundamentals of Accounting I","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS S5","groups":[]},{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS104A","code":"DBS 104A","title":"Economics I","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS S5","groups":[]},{"days":["Friday"],"start":"17:00","end":"19:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"BM 201(SMS COMP. LAB)","groups":[]}],"flex":false}
  ],
  "DBT": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"DBA105","code":"DBA 105","title":"Introduction to Business Law","lecturer":"Mr. Gideion Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"SGS T3","groups":[]}],"flex":false}
  ],
  "DPA": [
   {"key":"DPA111","code":"DPA 111","title":"Community Development","lecturer":"Mr. Xiaaba Yidana","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"DPA105","code":"DPA 105","title":"Politics and Administration","lecturer":"Dr. Kwame Okyere Andoh","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"DPA107","code":"DPA 107","title":"Public Sector Management","lecturer":"Mr. Jude T. Adjoe","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"DPA101","code":"DPA 101","title":"Fundamentals of Public Administration","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"DPA103","code":"DPA 103","title":"Financial Accounting","lecturer":"Dr. Evans Agalega","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"BM 206","groups":[]}],"flex":false},
   {"key":"DPA109","code":"DPA 109","title":"Public Procurement and Supply Chain Management","lecturer":"Godfred O. Bempah","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 206","groups":[]}],"flex":false}
  ],
  "DPR": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"PR108","code":"PR 108","title":"French Language Proficienecy","lecturer":"Ransford Gameli Klinogo","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"PR108B","code":"PR 108","title":"Psychology","lecturer":"Dr. Daniel Sarpong","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"PR111","code":"PR 111","title":"Integrated Marketing Communication","lecturer":"Dr. George Aboagye Agyeman","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"BM 201 (SMS COMPUTER LAB)","groups":[]}],"flex":false},
   {"key":"PR113","code":"PR 113","title":"Marketing Fundamentals","lecturer":"Ms. Ruth Asabea Addo","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS T4","groups":[]}],"flex":false}
  ],
  "Diploma Fashion & Textile": [
   {"key":"DFT101","code":"DFT 101","title":"Pattern Drafting","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"DFT105","code":"DFT 105","title":"Elements of Design","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"FMC125","code":"FMC 125","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DFT107","code":"DFT 107","title":"Introduction to Bibress and Yarns","lecturer":"Mr. Reindolf Baafi","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"DFT103","code":"DFT 103","title":"Garment Technology I","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"DFT109","code":"DFT 109","title":"Basic Fashion Trend and Equipment","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"DFT111","code":"DFT 111","title":"General Science I","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "EET I": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"EET197P","code":"EET 197","title":"Electrical Practicals","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Tuesday"],"start":"08:00","end":"12:00","venue":"Mechatronics Lab","groups":[]}],"flex":false},
   {"key":"EET159","code":"EET 159","title":"Engineering Mathematics","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"ENT135","code":"ENT 135","title":"Entrepreneurship T","lecturer":"Nelson Owusu Boadi","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"EET161","code":"EET 161","title":"Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"EET123","code":"EET 123","title":"Electrical Drawing","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"EET173","code":"EET 173","title":"Engineering Communication","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"EET147","code":"EET 147","title":"Electrical Engineering Principles","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"EET111","code":"EET 111","title":"Engineering Science","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AS 107","groups":[]}],"flex":false}
  ],
  "Fashion Certificate II": [
   {"key":"FTC114","code":"FTC/FTA 114","title":"Millinery and Accessories","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FIC123","code":"FIC 123","title":"Integrated Science","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP112","code":"ETP 112","title":"Entrepreneurship","lecturer":"Eugene Oware Koranteng","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FMC111","code":"FMC 111","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FCC126","code":"FCC 126","title":"English","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC242","code":"FTC 242","title":"Social Studies","lecturer":"Michael Atakro","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA125","code":"FTA 125 / FTC 125","title":"Fashion Design Processes","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA116","code":"FTA/FTC 116","title":"Safety Tools and Equipment","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA123","code":"FTA 123 / FTC 123","title":"Garment Construction Theory","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"FTA112P","code":"FTA/FTC 112","title":"Garment Construction Practical","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"BM 201(SMS COMP. LAB.)","groups":[]}],"flex":false},
   {"key":"FTA131","code":"FTA/FTC 131","title":"Pattern Drafting and Adaptation","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"08:00","end":"11:00","venue":"SGS LR 3","groups":[]}],"flex":false},
   {"key":"FTA118","code":"FTA/FTC 118","title":"Textiles","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA117","code":"FTA/FTC 117","title":"Tailoring","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Friday"],"start":"17:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false}
  ],
  "Graphic Design": [
   {"key":"BGD117","code":"BGD 117","title":"Computer and Information Management","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"BM 201(SMS COMP. LAB)","groups":["A"]}],"flex":false},
   {"key":"BGD107","code":"BGD 107","title":"Basic Design I","lecturer":"Mr. Mr. Samuel Osei Sarpong","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS F5","groups":["A"]}],"flex":false},
   {"key":"BGD109","code":"BGD 109","title":"Fundamentals of Drawing","lecturer":"Mr. Mr. Samuel Osei Sarpong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS F5","groups":["A"]}],"flex":false},
   {"key":"BGD103","code":"BGD 103","title":"Introduction to Graphic Design","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS F5","groups":["A"]}],"flex":false},
   {"key":"BGD113","code":"BGD 113","title":"Introduction to Digital Image","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"SGS F4","groups":["A"]}],"flex":false},
   {"key":"BGD115","code":"BGD 115","title":"Lettering and Typography","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"SGS F5","groups":["A"]}],"flex":false},
   {"key":"BGD111","code":"BGD 111","title":"Visual Communication Design","lecturer":"Mr. Samuel Osei Sarpong","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"SGS F5","groups":["A"]}],"flex":false},
   {"key":"BCOS101","code":"BCOS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"SGS F4","groups":["A"]}],"flex":false}
  ],
  "HND Accountancy": [
   {"key":"ACCT105","code":"ACCT 105","title":"Legal Enviroment of Business","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"ACCT103","code":"ACCT 103","title":"Micro Economics","lecturer":"Mrs. Doris Ntim","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"ACCT107","code":"ACCT 107","title":"Introduction to Public Administration","lecturer":"Dr. Kwame Okyere Andoh","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"ACCT109","code":"ACCT 109","title":"Logic and Critical Thinking","lecturer":"Dr. Kwame Okyere Andoh","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"ACCT101","code":"ACCT 101","title":"Principles of Financial Accounting I","lecturer":"Dr. Francis Ameyaw","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false}
  ],
  "HND Automotive Engineering": [
   {"key":"MCE121","code":"MCE 121","title":"Thermodynamics","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Technical Drawing I","lecturer":"Mr. Emmanuel Duodu","sessions":[{"days":["Tuesday"],"start":"06:00","end":"11:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Engineering Mathematics","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME105","code":"AME 105","title":"Strength of Materials","lecturer":"Mr. James Oteng","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"AME101","code":"AME 101","title":"Health and Safety","lecturer":"Mr. Ebenezer Kwadjo Dankyi","sessions":[{"days":["Thursday"],"start":"06:00","end":"10:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME103","code":"AME 103","title":"Applied Electricity","lecturer":"Mr. James Oteng","sessions":[{"days":["Thursday"],"start":"12:00","end":"17:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false}
  ],
  "HND Biomedical Engineering": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BME111018C3","code":"","title":"Bme 1110","lecturer":"Engineering Drawing With Matlab","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Prof. Seth Alornyo","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"BME103","code":"BME 103","title":"Basic Mechanics of Machines","lecturer":"Mr. Felix Ofosuhene Djan","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME105","code":"BME 105","title":"Genral Chemistry","lecturer":"Ms. Christiana Narkie Mensah","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BME109","code":"BME 109","title":"General Physics","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"BME101","code":"BME 101","title":"Algebra","lecturer":"Mr. Swallah Suraka","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AS 108","groups":["A"]}],"flex":false}
  ],
  "HND Building Technology": [
   {"key":"BUT107","code":"BUT 107","title":"Building Drawing I","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"MAT101","code":"MAT 101","title":"Building Mathematics","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"BUT109","code":"BUT 109","title":"Construction Technology I","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BUT101","code":"BUT 101","title":"Building Science I","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"BUT103","code":"BUT 103","title":"Building Materials","lecturer":"Dr. Millicent Owusu-Kumi","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"BUT105","code":"BUT 105","title":"Strength of Materials I","lecturer":"Mr. Stephen Sarfo","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS S5","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Comunication Skils I","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"AFS101B","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Civil Engineering": [
   {"key":"CVE109","code":"CVE 109","title":"Civil Engineering Drawing I","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"CVE111","code":"CVE 111","title":"Elementary Structure","lecturer":"Mr. Michael Okine / Mr. Eric Sackey","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CVE103","code":"CVE 103","title":"Strength of Materials","lecturer":"Mr. Eric Sackey / Mr. Marcos Aboagye","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CVE101","code":"CVE 101","title":"Civil Engineering Materials","lecturer":"Mr. Kwame A.O. Agyekum","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Engineering Mathematics I","lecturer":"Mr. Adubofour Frimpong","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CVE105","code":"CVE 105","title":"Fluid Mechanics I","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CEV107","code":"CEV 107","title":"Basic Mechanics of Machines","lecturer":"Mr. Shadrak Osei Brew","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Computer Science": [
   {"key":"CSD109","code":"CSD 109","title":"Computer Application","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS T3","groups":["A","B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS T3","groups":["A","B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"CSD107","code":"CSD 107","title":"Discete Mathemtics","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS T3","groups":["A","B"]}],"flex":false},
   {"key":"CSD103","code":"CSD 103","title":"Introduction to Programming","lecturer":"Mr. Collinson Colin Agbesi","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"COMP. LAB 1","groups":["A","B"]}],"flex":false},
   {"key":"CSD105","code":"CSD 105","title":"Fundamentals of Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS T3","groups":["A","B"]}],"flex":false},
   {"key":"CSD111","code":"CSD 111","title":"Introduction to Computer Science","lecturer":"Dr. Sarah Dsane","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"SGS T3","groups":["A","B"]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Control Systems)": [
   {"key":"EEE143","code":"EEE 143","title":"Electrical Eng. LAB I (Electronics I/ Measurement and Instrumentation Lab))","lecturer":"Fabian Baah","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"EEE143B","code":"EEE 143","title":"Electrical Eng. LAB I (Network Analysis I LAB)","lecturer":"Fabian Baah","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"MCE115","code":"MCE 115","title":"Engineering Drawing","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"EEE101","code":"EEE 101","title":"Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"MATHIII","code":"MATH III","title":"Engineering Mathematics I","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"EEE125","code":"EEE 125","title":"Measurement and Instrumentation","lecturer":"Ms. Akua Achiaa","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"EEE121","code":"EEE 121","title":"Network Analysis I","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Medical Equipment)": [
   {"key":"EEE143","code":"EEE 143","title":"Electrical Eng. LAB I (Electronics I/ Measurement and Instrumentation Lab))","lecturer":"Fabian Baah","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"EEE143B","code":"EEE 143","title":"Electrical Eng. LAB I (Network Analysis I LAB)","lecturer":"Fabian Baah","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"MCE115","code":"MCE 115","title":"Engineering Drawing","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"EEE101","code":"EEE 101","title":"Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"MATHIII","code":"MATH III","title":"Engineering Mathematics I","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"EEE125","code":"EEE 125","title":"Measurement and Instrumentation","lecturer":"Ms. Akua Achiaa","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"EEE121","code":"EEE 121","title":"Network Analysis I","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Power Systems)": [
   {"key":"EEE143","code":"EEE 143","title":"Electrical Eng. LAB I (Electronics I/ Measurement and Instrumentation Lab))","lecturer":"Fabian Baah","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"EEE143B","code":"EEE 143","title":"Electrical Eng. LAB I (Network Analysis I LAB)","lecturer":"Fabian Baah","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"MCE115","code":"MCE 115","title":"Engineering Drawing","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"EEE101","code":"EEE 101","title":"Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"MATHIII","code":"MATH III","title":"Engineering Mathematics I","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"EEE125","code":"EEE 125","title":"Measurement and Instrumentation","lecturer":"Ms. Akua Achiaa","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"EEE121","code":"EEE 121","title":"Network Analysis I","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Telecommunications)": [
   {"key":"EEE143","code":"EEE 143","title":"Electrical Eng. LAB I (Electronics I/ Measurement and Instrumentation Lab))","lecturer":"Fabian Baah","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"EEE143B","code":"EEE 143","title":"Electrical Eng. LAB I (Network Analysis I LAB)","lecturer":"Fabian Baah","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"MCE115","code":"MCE 115","title":"Engineering Drawing","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"EEE101","code":"EEE 101","title":"Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"MATHIII","code":"MATH III","title":"Engineering Mathematics I","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 201","groups":[]}],"flex":false},
   {"key":"EEE125","code":"EEE 125","title":"Measurement and Instrumentation","lecturer":"Ms. Akua Achiaa","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"EEE121","code":"EEE 121","title":"Network Analysis I","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false}
  ],
  "HND Energy Systems Engineering": [
   {"key":"ESE103","code":"ESE 103","title":"Thermodynamics","lecturer":"Prof. Richard Arthur","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Technical Drawing I","lecturer":"Mr. Emmanuel Duodu","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"FBNE Drawing Room","groups":["A"]}],"flex":false},
   {"key":"MCE161","code":"MCE 161","title":"Workshop Procedure and Practice","lecturer":"","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":["A"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Engineering Mathematics I","lecturer":"Dr. Kofi Nyarko Ampaw","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"ESE101","code":"ESE 101","title":"Energy Resources","lecturer":"Mr. Maxwell Quaquah","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"ICT101","code":"ICT 101","title":"Computer Literacy I","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Environmental Management Technology": [
   {"key":"EMT113","code":"EMT 113","title":"Basic Soil Science","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"EMT117","code":"EMT 117","title":"Introduction to Environmental Technology","lecturer":"Mr. Stephen Tsike","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"BM 210","groups":["A"]}],"flex":false},
   {"key":"EMT111","code":"EMT 111","title":"Introduction to Environmental Science I","lecturer":"Dr. Linda Appiah Boamah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"MATH101","code":"MATH 101","title":"Engineering Mathematics I","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"EMT115","code":"EMT 115","title":"Engineering Fundamentals","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"BM 208","groups":["A"]}],"flex":false}
  ],
  "HND Fashion & Textile": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"FDT107","code":"FDT 107","title":"Fibres and Yarn Preparation","lecturer":"Mr. Reindolf Baafi","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"SGS LR 2","groups":["A"]}],"flex":false},
   {"key":"FDT109","code":"FDT 109","title":"Introduction to Fashion Design","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"SGS LR 2","groups":["A"]}],"flex":false},
   {"key":"FDT111","code":"FDT 111","title":"History of Fashion","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"FDT101","code":"FDT 101","title":"Introduction to Pattern Technology","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS LR 2","groups":["A"]}],"flex":false},
   {"key":"FDT103","code":"FDT 103","title":"Introduction to Sewing Technology","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Wednesday"],"start":"08:00","end":"11:00","venue":"SGS LR 2","groups":["A"]}],"flex":false},
   {"key":"FDT105","code":"FDT 105","title":"Introduction to Fashion Illustration","lecturer":"Mr. Mr. Samuel Osei Sarpong","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Mark Offei","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"FDT113","code":"FDT 113","title":"Introduction to Clothing Management Technology","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Food Technology": [
   {"key":"FTP111","code":"FTP 111","title":"Physical Chemistry","lecturer":"Mr. Nomolox S.kofi Adherr / Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"FTP121","code":"FTP 121","title":"General Biology","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"FTP141","code":"FTP 141","title":"Introductory Nutrition","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"FTP151","code":"FTP 151","title":"Introduction to Food Microbiology","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "HND Hospitality Management": [
   {"key":"HCM141","code":"HCM 141","title":"Accommodation Operation I","lecturer":"Mrs. Grace Owusu Gyasi / Evelyn Acheampong","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"HCM111","code":"HCM 111","title":"Food Production Operation I","lecturer":"Mrs. Grace Owusu Gyasi / Mrs. Dorothy Livingstone","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"SCN121","code":"SCN 121","title":"Food Science","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"HCM131P","code":"HCM 131","title":"Front Office Operation I Practical","lecturer":"Ms. Barbara Addo-Kesse / Ms. Evelyn Acheampong","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FINE DINNING","groups":["A"]}],"flex":false},
   {"key":"HCM141P","code":"HCM 141","title":"Accommodation Operation I Practical","lecturer":"Mrs. Grace Owusu Gyasi / Evelyn Acheampong","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"KTU Guest House / Field","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"LARGESCALEC7C5P","code":"","title":"Large Scale / Small Scale / F & B Service / Food Prod. (Practicals)","lecturer":"","sessions":[{"days":["Wednesday"],"start":"06:00","end":"20:00","venue":"Kitchen / Restaurant","groups":["A"]}],"flex":false},
   {"key":"HCM121","code":"HCM 121","title":"Food and Beverage Service I","lecturer":"Mrs. Grace Selorm Nartey / Ms. Juliana Ofosua Asante","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS F4","groups":["A"]}],"flex":false},
   {"key":"HCM131","code":"HCM 131","title":"Front Office Operation I","lecturer":"Ms. Barbara Addo-Kesse / Ms. Evelyn Acheampong","sessions":[{"days":["Friday"],"start":"07:00","end":"09:00","venue":"SGS F4","groups":["A"]}],"flex":false},
   {"key":"SCN141","code":"SCN 141","title":"Sanitation, Safety and First Aid","lecturer":"Mr. Ebenezer Nartey / ","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Marketing": [
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Solomon Anab","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":["A","B"]}],"flex":false},
   {"key":"MKT102","code":"MKT 102","title":"Quantitative Studies","lecturer":"","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"MKT109","code":"MKT 109","title":"Marketing Environment I","lecturer":"Dr. Dennis Owusu Amofah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"MKT105","code":"MKT 105","title":"Fundamentals of Marketing","lecturer":"Mr. Joy Manteaw","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Edward Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AD 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT103","code":"MKT 103","title":"Micro Economics","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"MKT107","code":"MKT 107","title":"Customer Communication I","lecturer":"Mr. Richard Amoasi","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"BM 206","groups":["A","B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false}
  ],
  "HND Mechanical Engineering (Plant)": [
   {"key":"MAT111","code":"MAT 111","title":"Algebra","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE121","code":"MCE 121","title":"Thermodynamics I","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"MCE161","code":"MCE 161","title":"Workshop Process and Practice","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Tuesday"],"start":"08:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"MCE191","code":"MCE 191","title":"Strength of Materilas I","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"MCE131","code":"MCE 131","title":"Mechanics of Machines I","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Friday"],"start":"13:00","end":"16:00","venue":"AS 203","groups":[]}],"flex":false}
  ],
  "HND Mechanical Engineering (Production)": [
   {"key":"MAT111","code":"MAT 111","title":"Algebra","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE121","code":"MCE 121","title":"Thermodynamics I","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE151","code":"MCE 151","title":"Engineering Drawing","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false},
   {"key":"MCE161","code":"MCE 161","title":"Workshop Process and Practice","lecturer":"Mr. Samuel Darko","sessions":[{"days":["Tuesday"],"start":"08:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"MCE191","code":"MCE 191","title":"Strength of Materilas I","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Mr. Emmanuel Kakraba","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"MCE131","code":"MCE 131","title":"Mechanics of Machines I","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Friday"],"start":"13:00","end":"16:00","venue":"AS 203","groups":[]}],"flex":false}
  ],
  "HND Networking & Management": [
   {"key":"CSD107","code":"CSD 107","title":"Discrete Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS T1","groups":["A","B"]},{"days":["Monday"],"start":"12:00","end":"15:00","venue":"SGS T4","groups":["C","D"]}],"flex":false},
   {"key":"CSD105","code":"CSD 105","title":"Fundamentals of Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"SGS T4","groups":["C","D"]},{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"CSD109","code":"CSD 109","title":"Computer Application","lecturer":"Mr. Mark Offei","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"SGS T1","groups":["A","B"]},{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS T4","groups":["C","D"]}],"flex":false},
   {"key":"CSD119","code":"CSD 119","title":"Introduction to Information Technology","lecturer":"Dr. Sarah Dsane","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS T4","groups":["C","D"]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills","lecturer":"Dr. Ebenezer Asinyor","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS T4","groups":["C","D"]},{"days":["Friday"],"start":"14:00","end":"16:00","venue":"SGS T1","groups":["A","B"]}],"flex":false},
   {"key":"CSD103","code":"CSD 103","title":"Introduction to Programming","lecturer":"Mr. Collinson Colin Agbesi","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"SGS T4","groups":["C","D"]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"COMP. LAB 1","groups":["A"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"COMP. LAB 1","groups":["B"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS T4","groups":["C","D"]},{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"SGS T1","groups":["A","B"]}],"flex":false}
  ],
  "HND Postharvest Technology": [
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Prof. Seth Alornyo","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"THIN CLIENT LAB","groups":[]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "HND Purchasing & Supply Science": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"PUS105","code":"PUS 105","title":"Introduction to Procurement Management","lecturer":"Harrison Nuertey","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"PUS103","code":"PUS 103","title":"Micro Economics I","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"PUS101","code":"PUS 101","title":"Quantitative Methods","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"PUS107","code":"PUS 107","title":"Internal and External Relationship in Procurement I","lecturer":"Dr. Dennis Amoako","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS S2","groups":["A"]}],"flex":false},
   {"key":"PUS109","code":"PUS 109","title":"Procurement Context I","lecturer":"Frank K. Takyi","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS S2","groups":["A"]}],"flex":false}
  ],
  "HND Secretaryship & Management Studies": [
   {"key":"SMS113","code":"SMS 113","title":"Introduction to Secretarial English","lecturer":"Mr. Nana Yaw Ofori Gyasi","sessions":[{"days":["Monday"],"start":"07:00","end":"09:00","venue":"BM 206","groups":["A"]}],"flex":false},
   {"key":"SMS114","code":"SMS 114","title":"Principles of Management","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"BM 205","groups":["A"]}],"flex":false},
   {"key":"SMS111","code":"SMS 111","title":"Computer Keyboarding Techniques","lecturer":"Dr. D.A. Agyemfour Sarpong","sessions":[{"days":["Monday"],"start":"17:00","end":"19:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A"]},{"days":["Tuesday"],"start":"07:00","end":"09:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A"]}],"flex":false},
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Nana Yaw Ofori Gyasi","sessions":[{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"CLT101","code":"CLT 101","title":"Computer Literacy I","lecturer":"Prof. Patricia Ghann","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"THIN CLIENT LAB","groups":["A"]}],"flex":false},
   {"key":"SMS115","code":"SMS 115","title":"Introduction to Economics","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Bernard Okoampa Otu","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "HND Statistics": [
   {"key":"COS101","code":"COS 101","title":"Communication Skills I","lecturer":"Mr. Ishmael Duah","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"AFS101","code":"AFS 101","title":"African Studies I","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "Pre-HND": [
   {"key":"INTEGRATEDBB8D","code":"","title":"Integrated Science","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS T5","groups":[]},{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"ENGLISH7846","code":"","title":"English","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS S2","groups":[]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"MATHEMATIC540B","code":"","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"SGS T5","groups":[]},{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"SGS T5","groups":[]}],"flex":false}
  ]
 },
 "200": {
  "Advance Fashion Certificate II": [
   {"key":"FTA243P","code":"FTA/FTC 243","title":"Garment Construction Practical / Modelling and Draping","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"FTA238","code":"FTA 238 / FTC 238","title":"Textiles","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FMC245","code":"FMC 245","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA241","code":"FTA/FTC 241","title":"Course Work","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP211","code":"ETP 211","title":"Entrepreneurship","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC242","code":"FTC 242","title":"Social Studies","lecturer":"Michael Atakro","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FIC223","code":"FIC 223","title":"Integrated Science","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC244","code":"FTC 244 / FTA 244","title":"Millinery and Accessories","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Thursday"],"start":"07:00","end":"10:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA236","code":"FTA 236 / FTC 236","title":"Fashion Design Processes","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC226","code":"FTC 226","title":"English","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA247","code":"FTA 247 / FTC 247","title":"Tailoring","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA241B","code":"FTA/FTC 241","title":"Pattern Drafting and Adaptation","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"SGS LR 3","groups":[]}],"flex":false},
   {"key":"FTA243","code":"FTA 243 / FTC 242","title":"Garment Construction Theory","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS LR 1","groups":[]}],"flex":false}
  ],
  "B.Tech Accountancy": [
   {"key":"BACT201","code":"BACT 201","title":"Financial Reporting","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BACT203","code":"BACT 203","title":"Cost Accounting I","lecturer":"Mr. Frank Ahiale","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BACT205","code":"BACT 205","title":"Audit and Internal Review","lecturer":"Dr. Victor Curtis Lartey","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BACT211","code":"BACT 211","title":"Principles of Marketing","lecturer":"Dr. Dennis Owusu Amofah","sessions":[{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BFRN213","code":"BFRN 213","title":"Introduction to French Communication","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BACT207","code":"BACT 207","title":"Business Management","lecturer":"Dr. Akwasi Adjei Kuffour","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BACT209","code":"BACT 209","title":"Management Information Systems","lecturer":"Prof. Martin Offei Otu","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS F3","groups":[]}],"flex":false}
  ],
  "B.Tech Artificial Intelligence and Robotics": [
   {"key":"BAIR211","code":"BAIR 211","title":"Computer Society and Humanity","lecturer":"Dr. Sarah Dsane","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR213","code":"BAIR 213","title":"Programming with JAVA","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Thursday"],"start":"08:00","end":"11:00","venue":"COMP. LAB 2","groups":[]}],"flex":false},
   {"key":"BAIR209","code":"BAIR 209","title":"Matheamtical Modelling in AI","lecturer":"Mr. Felix Darko","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR205","code":"BAIR 205","title":"Software Engineering","lecturer":"Dr. Ebenezer Komla Gavua","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR201","code":"BAIR 201","title":"Fundamentals of Technological Change in Digital Systems","lecturer":"M. Daniel Owusu Darko","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 112","groups":[]}],"flex":false}
  ],
  "B.Tech Automotive Engineering": [
   {"key":"AME261","code":"AME 261","title":"Electrical and Monitoring Systems","lecturer":"Mr. Ebenezer Kwadjo Dankyi","sessions":[{"days":["Monday"],"start":"06:00","end":"10:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"MATH265","code":"MATH 265","title":"Differential Equations","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME269","code":"AME 269","title":"Climate Control Systems","lecturer":"Mr. Felix Amoasi","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"EME267","code":"EME 267","title":"Electrical and Electronic Diagnostics","lecturer":"Mr. John Abban","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME265","code":"AME 265","title":"Automotive Workshop Management I","lecturer":"Rev. George Bright Gyamfi","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME267","code":"AME 267","title":"Statics of Solid Mechanics","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME251","code":"AME 251","title":"Thermodynamics I","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AFS261","code":"AFS 261","title":"African Studies I","lecturer":"Stephen Ababio","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME263","code":"AME 263","title":"Computer Aided Design (CAD)","lecturer":"Mr. Gabriel Godzi","sessions":[{"days":["Friday"],"start":"16:00","end":"19:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false}
  ],
  "B.Tech Biomedical Engineering": [
   {"key":"BME215","code":"BME 215","title":"Fundamentals of Research Methods","lecturer":"Ms. Mavis Adamki","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME201","code":"BME 201","title":"Basic of Human Anatomy and Physiology","lecturer":"Mr. Swallah Suraka","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"MTH201","code":"MTH 201","title":"Mathematics for Biomedical Engineering","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME203","code":"BME 203","title":"Fundamentals of Hospital Design and Safety","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME205","code":"BME 205","title":"Applied Electronic Circuit and Systems Design","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME209","code":"BME 209","title":"Biomedical Sensors and Measurement Device","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME211","code":"BME 211","title":"Biomedical Sensors and Measurement Device LAB","lecturer":"Ms. Perpetual Seyram Dzivor","sessions":[{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"BME207","code":"BME 207","title":"Applied Electronic Circuit and Systems Design LAB","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (BST)": [
   {"key":"BTC205","code":"BTC 205","title":"Construction Information Technology","lecturer":"Prof. Richard Ohene Asiedu","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"QSCP201","code":"QSCP 201","title":"Construction Economics","lecturer":"Dr. John Cobbina","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC203","code":"BTC 203","title":"Critical Thinking","lecturer":"Dr. Eizel Aryee","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BSE203","code":"BSE 203","title":"Cold Water Systems","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BTC201","code":"BTC 201","title":"Principles of Law","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BSE203P","code":"BSE 203","title":"Cold Water Systems Practicals","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"BSE207","code":"BSE 207","title":"Basic Engineering Mathematics","lecturer":"Mr. Stephen Sarfo","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"CTM201","code":"CTM 201","title":"Concrete Construction Technology","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BSE201","code":"BSE 201","title":"Building Service and Equipment I","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"CTM203","code":"CTM 203","title":"Strength of Materials II","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"BSE205","code":"BSE 205","title":"Building Physics","lecturer":"Mr. Stephen Sarfo","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"FE 227/228","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (CTM)": [
   {"key":"BTC205","code":"BTC 205","title":"Construction Information Technology","lecturer":"Prof. Richard Ohene Asiedu","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"CTM207","code":"CTM 207","title":"Concrete Laboratory","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"QSCP201","code":"QSCP 201","title":"Construction Economics","lecturer":"Dr. John Cobbina","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"BTC203","code":"BTC 203","title":"Critical Thinking","lecturer":"Dr. Eizel Aryee","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"CCB 201","groups":["A"]}],"flex":false},
   {"key":"CTM207P","code":"CTM 207","title":"Concrete Laboratory Practical","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"CTM205","code":"CTM 205","title":"Statics and Rigid Bodies","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"CCB 201","groups":["A"]}],"flex":false},
   {"key":"BTC201","code":"BTC 201","title":"Principles of Law","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"BSE201","code":"BSE 201","title":"Building Service and Equipment I","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"CTM201","code":"CTM 201","title":"Concrete Construction Technology","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"CTM203","code":"CTM 203","title":"Strength of Materials II","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 302","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (QSCP)": [
   {"key":"BTC205","code":"BTC 205","title":"Construction Information Technology","lecturer":"Prof. Richard Ohene Asiedu","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"QSCP201","code":"QSCP 201","title":"Construction Economics","lecturer":"Dr. John Cobbina","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC203","code":"BTC 203","title":"Critical Thinking","lecturer":"Dr. Eizel Aryee","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"QSCP203","code":"QSCP 203","title":"Measurement of Superstructure Works I","lecturer":"Mr. Emmanuel Wiribare","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BTC201","code":"BTC 201","title":"Principles of Law","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"CTM205","code":"CTM 205","title":"Statics and Rigid Bodies","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"CCB 201","groups":["A"]}],"flex":false},
   {"key":"CTM201","code":"CTM 201","title":"Concrete Construction Technology","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BSE201","code":"BSE 201","title":"Building Service and Equipment I","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"CTM203","code":"CTM 203","title":"Strength of Materials II","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 302","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (Real Estate)": [
   {"key":"BTC205","code":"BTC 205","title":"Construction Information Technology","lecturer":"Prof. Richard Ohene Asiedu","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTC203","code":"BTC 203","title":"Critical Thinking","lecturer":"Dr. Eizel Aryee","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"REM205","code":"REM 205","title":"Accounting Principles for Property Practitioners","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BTC201","code":"BTC 201","title":"Principles of Law","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"REM207","code":"REM 207","title":"Introduction to Real Estate Industry","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Tuesday"],"start":"13:00","end":"16:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"CTM201","code":"CTM 201","title":"Concrete Construction Technology","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BSE201","code":"BSE 201","title":"Building Service and Equipment I","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"CTM203","code":"CTM 203","title":"Strength of Materials II","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"REM203","code":"REM 203","title":"Quantitative and Financial Mathematics","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"REM201","code":"REM 201","title":"Real Estate Economics","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"AS 103","groups":["A"]}],"flex":false}
  ],
  "B.Tech Civil Engineering": [
   {"key":"CEB209","code":"CEB 209","title":"Soil and Rock Mechanics I","lecturer":"Mr. Samuel Yaw Asante","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"CEB205","code":"CEB 205","title":"Structural Analysis","lecturer":"Mr. Shadrak Osei Brew","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"MATH201","code":"MATH 201","title":"Differential Methods","lecturer":"Mr. Adubofour Frimpong","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"CEB203","code":"CEB 203","title":"Civil Engineering Drawing","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS F2","groups":["A"]},{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"SGS F2","groups":["B"]}],"flex":false},
   {"key":"CEB213","code":"CEB 213","title":"Computer Application in Civil Engineering","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"FBNE COMP. LAB","groups":["A"]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"FBNE COMP. LAB","groups":["B"]}],"flex":false},
   {"key":"CEB201","code":"CEB 201","title":"Strength of Materials I","lecturer":"Dr. Agustine Lawer Korli","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"CEB211","code":"CEB 211","title":"Engineering Surveying I","lecturer":"Prof. Clement Nyamekye","sessions":[{"days":["Friday"],"start":"10:00","end":"13:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"CEB207","code":"CEB 207","title":"Engineering Hydraulics","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 001","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Computer Science": [
   {"key":"BCS203","code":"BCS 203","title":"Programming with C++","lecturer":"Mr. Collinson Colin Agbesi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"COMP. LAB 1","groups":["A"]},{"days":["Monday"],"start":"09:00","end":"12:00","venue":"COMP. LAB 1","groups":["C"]},{"days":["Monday"],"start":"12:00","end":"15:00","venue":"COMP. LAB 1","groups":["B"]},{"days":["Monday"],"start":"15:00","end":"18:00","venue":"COMP. LAB 1","groups":["D"]}],"flex":false},
   {"key":"BCS205B","code":"BCS 205","title":"Introduction to Algorithms","lecturer":"Dr. Kwesi Hughes-Lartey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 201","groups":["C","D"]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 201","groups":["A","B"]}],"flex":false},
   {"key":"BCS213","code":"BCS 213","title":"Numerical Methods and Analysis with Matlab","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 201","groups":["A","B"]},{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 201","groups":["C","D"]}],"flex":false},
   {"key":"BCS201","code":"BCS 201","title":"Data Communication and Networking","lecturer":"Dr. Francis Botchey","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"CCB 201","groups":["C","D"]},{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"CCB 201","groups":["A","B"]}],"flex":false},
   {"key":"BCS205","code":"BCS 205","title":"Data Structure and Algorithms","lecturer":"Mr. Micheal Kumi Otu","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 201","groups":["A","B"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 201","groups":["C","D"]}],"flex":false},
   {"key":"BCS211","code":"BCS 211","title":"Information Systems","lecturer":"Dr. Ebenezer Komla Gavua","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"CCB 201","groups":["C","D"]},{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"CCB 201","groups":["A","B"]}],"flex":false},
   {"key":"BCS207","code":"BCS 207","title":"Probability and Statistics","lecturer":"Dr. Boakye Agyemang","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 201","groups":["C","D"]},{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 201","groups":["A","B"]}],"flex":false},
   {"key":"BCS209","code":"BCS 209","title":"Computer Organisation and Architecture","lecturer":"Micheal Kumi Otu","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 201","groups":["A","B"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 201","groups":["C","D"]}],"flex":false}
  ],
  "B.Tech Electrical & Electronics Engineering": [
   {"key":"BEE225","code":"BEE 225","title":"Communication Systems","lecturer":"Dr. Moses Torkudzor","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":["C"]},{"days":["Monday"],"start":"15:00","end":"18:00","venue":"CCB 102","groups":["B"]},{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE249","code":"BEEE 249","title":"Stationary and DC Machines","lecturer":"Mr. Paul Kusi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 102","groups":["A"]},{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 102","groups":["B"]},{"days":["Monday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":["C"]}],"flex":false},
   {"key":"BEEE237","code":"BEEE 237","title":"Power Systems Analysis and Computation","lecturer":"Seth Bedu Rockson","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"CCB 102","groups":["A"]},{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"CCB 102","groups":["B"]},{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"CCB 101","groups":["C"]}],"flex":false},
   {"key":"BEEE263","code":"BEEE 263","title":"Python Programming","lecturer":"Dr. Mustapha Adamu","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":["C"]},{"days":["Monday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":["A"]},{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":["B"]}],"flex":false},
   {"key":"MATH201","code":"MATH 201","title":"Differential Equations","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 102","groups":["B"]},{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 101","groups":["C"]},{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE213","code":"BEEE 213","title":"Computer Application","lecturer":"Solomon Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":["A"]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"FOE COMP. LAB","groups":["B"]},{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"FOE COMP. LAB","groups":["C"]},{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"FOE COMP. LAB","groups":["A"]},{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"FOE COMP. LAB","groups":["B"]},{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"FOE COMP. LAB","groups":["C"]}],"flex":false},
   {"key":"BEEE251P","code":"BEEE 251","title":"Engineering Practical III","lecturer":"Felix Baah Sey","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"ELECT. ENG. LAB","groups":["A"]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":["B"]},{"days":["Friday"],"start":"10:00","end":"12:00","venue":"ELECT. ENG. LAB","groups":["C"]},{"days":["Friday"],"start":"12:00","end":"14:00","venue":"ELECT. ENG. LAB","groups":["A"]},{"days":["Friday"],"start":"14:00","end":"16:00","venue":"ELECT. ENG. LAB","groups":["C"]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"ELECT. ENG. LAB","groups":["B"]}],"flex":false}
  ],
  "B.Tech Energy Systems Engineering": [
   {"key":"RENE251","code":"RENE 251","title":"Heat Transfer","lecturer":"Dr. Enoch Asante","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"MKT251","code":"MKT 251","title":"Marketing","lecturer":"Ms. Ruth Asabea Addo","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"PUS255","code":"PUS 255","title":"Critical Thinking","lecturer":"","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE253","code":"RENE 253","title":"Computer Programming","lecturer":"","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"MATH251","code":"MATH 251","title":"Engineering Mathematics I","lecturer":"Dr. Enoch Asante","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"LAN251","code":"LAN 251","title":"Law of Business & Carriage","lecturer":"Mrs. Dorothy Mamphey-Otibo","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FE 225/226","groups":["A"]}],"flex":false}
  ],
  "B.Tech Environmental Management Technology": [
   {"key":"ENMT207","code":"ENMT 207","title":"Geochemistry","lecturer":"Mr. Emmanuel Addo","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT205","code":"ENMT 205","title":"Environmental Law and Policy","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMTSOLIDW427F","code":"","title":"ENMT Solid Waste Management I","lecturer":"Dr. Yaw O. Mante","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT213","code":"ENMT 213","title":"Environmental Microbiology","lecturer":"Dr. Feizel Aryee","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"ENMT211","code":"ENMT 211","title":"Hydrology","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"ENMT209","code":"ENMT 209","title":"Sustainable Development","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"ENMT203","code":"ENMT 203","title":"Water Resources Management","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"BFRE201","code":"BFRE 201","title":"French","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"AS 203","groups":["A"]}],"flex":false}
  ],
  "B.Tech Fashion & Textile": [
   {"key":"BFT207","code":"BFT 207","title":"Chemical Process & Dyeing","lecturer":"Prof. Joseph Osei","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"BFT201","code":"BFT 201","title":"Introduction to Pattern Technology","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS LR 3","groups":["A"]},{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS LR 3","groups":["B"]}],"flex":false},
   {"key":"BFT215","code":"BFT 215","title":"Introduction to Millinery and Accessories","lecturer":"Dr. Dymphna Bakker-Edoh","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS LR 3","groups":["A"]},{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"SGS LR 3","groups":["B"]}],"flex":false},
   {"key":"BFT209","code":"BFT 209","title":"Introduction to Garment Technology","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS LR 1","groups":["A"]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT211","code":"BFT 211","title":"Creative Design and Working Drawing","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS LR 1","groups":["A"]},{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT203","code":"BFT 203","title":"Introduction to Garment Technology","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS LR 1","groups":["A"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT213","code":"BFT 213","title":"Research Methods","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"CCB 001","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Food Technology": [
   {"key":"BFT263","code":"BFT 263","title":"Postharvest Technology","lecturer":"Mr. Eric Frimpong / Solomon Anim","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"STAT201","code":"STAT 201","title":"Basic Statistics","lecturer":"Dr. Boakye Agyemang","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BFT233","code":"BFT 233","title":"Food Processing and Preservation","lecturer":"Dr. Vida Opoku Edusei / Mr. Maxwell Adu","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT243","code":"BFT 243","title":"Functional Food and Nutraceuticals","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BFT253","code":"BFT 253","title":"Food Packaging","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT213","code":"BFT 213","title":"Food Chemistry I","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT233B","code":"BFT 233","title":"Principles of Food Analysis","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT233P","code":"BFT 233","title":"Food Processing and Preservation Practical","lecturer":"Dr. Vida Opoku Edusei / Mr. Maxwell Adu","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BFT213P","code":"BFT 213","title":"Food Chemistry I Practicals","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BFT233PB","code":"BFT 233","title":"Principles of Food Analysis Practical","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"Laboratory","groups":[]}],"flex":false}
  ],
  "B.Tech Hospitality Management": [
   {"key":"BHT201P","code":"BHT 201","title":"Food Production Management Practicals","lecturer":"Ms. Barbara Addo-Kesse / Ms. Comfort Kumi","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"Hospitality Kitchen","groups":[]}],"flex":false},
   {"key":"LGS203","code":"LGS 203","title":"Legal Environment of Business","lecturer":"","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"BHT205","code":"BHT 205","title":"Food Technology","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BHT209","code":"BHT 209","title":"Intermidiate Accommodation Operation","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BHT201","code":"BHT 201","title":"Food Production Management","lecturer":"Ms. Barbara Addo-Kesse / Ms. Comfort Kumi","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BHT205P","code":"BHT 205","title":"Food Technology Practical","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Thursday"],"start":"07:00","end":"10:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BHT203","code":"BHT 203","title":"Tour Guiding and Operations","lecturer":"Mr. Bright Danquah","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"CCB 002","groups":[]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"Field","groups":[]}],"flex":false},
   {"key":"FRN203","code":"FRN 203","title":"Hospitality and Tourism French","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BHT207","code":"BHT 207","title":"Hospitality and Tourism Accounting","lecturer":"Dr. Eic Kofi Boadi","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BHT209P","code":"BHT 209","title":"Intermidiate Accommodation Operation Practicals","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"Ktu Guest House","groups":[]}],"flex":false}
  ],
  "B.Tech Information Communication Technology (ICT)": [
   {"key":"BICT207","code":"BICT 207","title":"Social,legal and Ethical Issues","lecturer":"Mr. Franklin A. Degadzor","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 201","groups":["C","D"]},{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"CCB 201","groups":["A","B"]}],"flex":false},
   {"key":"BICT205","code":"BICT 205","title":"Database and Technologies","lecturer":"Prof. Seth Alornyo","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 201","groups":["A","B"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 201","groups":["C","D"]}],"flex":false},
   {"key":"BICT201","code":"BICT 201","title":"Open Source Technology","lecturer":"Mr. Samuel Tawiah","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"CCB 201","groups":["C","D"]},{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"BICT209","code":"BICT 209","title":"Data Communication","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"CCB 201","groups":["A","B"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 101","groups":["C","D"]}],"flex":false},
   {"key":"STA210","code":"STA 210","title":"Probabiity & Statistics","lecturer":"Prof. G.K. Abledu","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"CCB 002","groups":["C","D"]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 002","groups":["A","B"]}],"flex":false},
   {"key":"BICT203","code":"BICT 203","title":"Programming with JAVA","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"COMP. LAB 1","groups":["A"]},{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"COMP. LAB 1","groups":["B"]},{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"COMP. LAB 1","groups":["C"]},{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"COMP. LAB 1","groups":["D"]}],"flex":false},
   {"key":"BICT211","code":"BICT 211","title":"Web Concept and Technology","lecturer":"Mr. Mark Offei","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 201","groups":["C","D"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 101","groups":["A","B"]}],"flex":false}
  ],
  "B.Tech Integrated Development Planning": [
   {"key":"PLC251","code":"PLC 251","title":"Seminar III","lecturer":"Neighbourhood Planning And Analysis - Dr. Prince G. Aning-Agyei / Dr. Richard A. Azerigyik","sessions":[{"days":["Tuesday"],"start":"06:00","end":"12:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"PLC261","code":"PLC 261","title":"Data Analysis and Compuing","lecturer":"Dr. Prince G. Aning-Agyei / Dr.","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"PLC257","code":"PLC 257","title":"Resources Planning and Development","lecturer":"Dr. Clement Mintah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"PLC253","code":"PLC 253","title":"Remote Sensing and GIS","lecturer":"Ishmael Bekoe","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"PLC259","code":"PLC 259","title":"Surveying and Mapping","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"16:30","end":"18:30","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"PLC255","code":"PLC 255","title":"Population and Development","lecturer":"Dr. Richard A. Azerigyik","sessions":[{"days":["Wednesday"],"start":"18:30","end":"20:30","venue":"AS 107","groups":[]}],"flex":false}
  ],
  "B.Tech Marketing": [
   {"key":"BTM201","code":"BTM 201","title":"Consumer Behaviour","lecturer":"Dr. Joseph Frempong","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM203","code":"BTM 203","title":"Integrated Marketing Communication","lecturer":"Mr. Joy Manteaw","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM207","code":"BTM 207","title":"Entrepreneurship I","lecturer":"Dr. Bernice Gligah","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM209","code":"BTM 209","title":"Organisational Behaviour","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM213","code":"BTM 213","title":"Business Law","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM211","code":"BTM 211","title":"Basic Fashion Design and Textiles","lecturer":"Dr. Dymphna Bakker-Edoh","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BTM205","code":"BTM 205","title":"Human Resources Management","lecturer":"Mr. Isaac Tornyi","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AD 203","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Plant)": [
   {"key":"MCE257","code":"MCE 257","title":"Machine Design I","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MAT253","code":"MAT 253","title":"Differential Equations","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE265","code":"MCE 265","title":"Mechanics of Fluids I","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE267","code":"MCE 267","title":"Manufacturing Technology I","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE259","code":"MCE 259","title":"Dynamics of Machinery","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE271","code":"MCE 271","title":"Technical Report Writing","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"MCE263","code":"MCE 263","title":"Computer Aided Design I (CAD)","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"MCE269","code":"MCE 269","title":"Computer Programming for Engineers","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"MCE273","code":"MCE 273","title":"Maintenance Management and Control","lecturer":"Mr. Collins L.A. Quansah","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AS 103","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Production)": [
   {"key":"MCE257","code":"MCE 257","title":"Machine Design I","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MAT253","code":"MAT 253","title":"Differential Equations","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE265","code":"MCE 265","title":"Mechanics of Fluids I","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE285","code":"MCE 285","title":"Metrology","lecturer":"Mr. Collins L.A. Quansah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE267","code":"MCE 267","title":"Manufacturing Technology I","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE259","code":"MCE 259","title":"Dynamics of Machinery","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS F1","groups":[]}],"flex":false},
   {"key":"MCE271","code":"MCE 271","title":"Technical Report Writing","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"MCE263","code":"MCE 263","title":"Computer Aided Design I (CAD)","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"MCE269","code":"MCE 269","title":"Computer Programming for Engineers","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false}
  ],
  "B.Tech Mechatronics": [
   {"key":"MTR257","code":"MTR 257","title":"Differential Equations & Linear Algebra","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR259","code":"MTR 259","title":"Entrepreneurship & Project Management","lecturer":"Mgt Stud. Dept.","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR251","code":"MTR 251","title":"Strength of Materials","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR253","code":"MTR 253","title":"Engineering Materials","lecturer":"Collins L..a. Quansah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR265","code":"MTR 265","title":"Dynamics of Solid Mechanics","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR255","code":"MTR 255","title":"Thermodynamics","lecturer":"Mr. Derrick Attoh Tettey","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR263","code":"MTR 263","title":"Embedded Systems II","lecturer":"Richard Mensah","sessions":[{"days":["Thursday"],"start":"16:00","end":"19:00","venue":"Mechatronics Lab","groups":["A"]}],"flex":false}
  ],
  "B.Tech Medical Laboratory Technology": [
   {"key":"MLS207P","code":"MLS 207","title":"Parasitology I Practical","lecturer":"Mr. Kwame Adomako Kwabia","sessions":[{"days":["Monday"],"start":"06:00","end":"20:00","venue":"","groups":["A","B"]},{"days":["Tuesday"],"start":"06:00","end":"20:00","venue":"","groups":["C","D"]}],"flex":true},
   {"key":"MLS211P","code":"MLS 211","title":"Haematology Practical I","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Monday"],"start":"06:00","end":"20:00","venue":"","groups":["A","B"]},{"days":["Tuesday"],"start":"06:00","end":"20:00","venue":"","groups":["C","D"]}],"flex":true},
   {"key":"MLS217P","code":"MLS 217","title":"Bacteriology I Practical","lecturer":"Mr. Seth Tenkorang Boateng","sessions":[{"days":["Monday"],"start":"06:00","end":"20:00","venue":"Lab / Field","groups":["A","B"]},{"days":["Tuesday"],"start":"06:00","end":"20:00","venue":"Lab / Field","groups":["C","D"]}],"flex":false},
   {"key":"MLS219","code":"MLS 219","title":"Occupational Health and Safety","lecturer":"Dr. Augustine Badu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["C","D"]},{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"MLS213","code":"MLS 213","title":"Medical Immmuniology","lecturer":"Hubert Maxwell Antwi","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["C","D"]},{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"MLS209","code":"MLS 209","title":"Haematology I","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Wednesday"],"start":"10:00","end":"12:00","venue":"CCB 301","groups":["A","B"]},{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":["C","D"]}],"flex":false},
   {"key":"MLS203","code":"MLS 203","title":"General Biochemistry","lecturer":"Dr. Mary Wilson","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"FBMS Theatre","groups":["C","D"]},{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"MLS201","code":"MLS 201","title":"Cell Structure and Function","lecturer":"Mr. Daniel Kobina Okwan","sessions":[{"days":["Wednesday"],"start":"13:00","end":"15:00","venue":"FBMS Theatre","groups":["A","B"]},{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"FBMS Theatre","groups":["C","D"]}],"flex":false},
   {"key":"MLS205","code":"MLS 205","title":"Parasitology I","lecturer":"Mr. Kwame Adomako Kwabia","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"CCB 301","groups":["A","B"]},{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"FBMS Theatre","groups":["C","D"]}],"flex":false},
   {"key":"MLS205B","code":"MLS 205","title":"Bacteriology","lecturer":"Mr. Seth Tenkorang Boateng","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"CCB 301","groups":["A","B"]},{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"FBMS Theatre","groups":["C","D"]}],"flex":false}
  ],
  "B.Tech Postharvest Technology": [
   {"key":"BPH203","code":"BPH 203","title":"Durable Crop Storage","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BPH205","code":"BPH 205","title":"Basic Postharvest Physiology","lecturer":"Dr. Vida Opoku Edusei / Mr. Maxwell Adu","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BPH209","code":"BPH 209","title":"Biological Materials and Environment","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"13:00","end":"15:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BPH211","code":"BPH 211","title":"Principles of Processing and Preservation","lecturer":"Mr. Eric Frimpong / Solomon Anim","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BPH201","code":"BPH 201","title":"Introduction to Statistics","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Wednesday"],"start":"08:00","end":"11:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"BPH213","code":"BPH 213","title":"Feed Production and Formulation","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Wednesday"],"start":"13:00","end":"16:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"BPH215","code":"BPH 215","title":"Storage Structures","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"BPH217","code":"BPH 217","title":"Biochemistry I","lecturer":"General Biochemistry - Dr. Mary Wilson","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"BPH207","code":"BPH 207","title":"Produce Drying","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"BM 210","groups":[]}],"flex":false}
  ],
  "B.Tech Procurement & Supply Science": [
   {"key":"BPS207","code":"BPS 207","title":"Enterprise Resource Planning","lecturer":"Godfred O. Bempah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS209","code":"BPS 209","title":"Business Law in Supply Chain Management","lecturer":"Kwabena Amankwah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS201","code":"BPS 201","title":"Business Communication","lecturer":"Rev. Paul Baah","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS205","code":"BPS 205","title":"Introduction to Logistics Management","lecturer":"Dr. Mumuni Ishawu","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS203","code":"BPS 203","title":"Smart Supply Chain","lecturer":"Dr. J.y Osei-Owusu","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS201B","code":"BPS 201","title":"Procurement Principles and Methods","lecturer":"Dr. Gloria Pokua-Duah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"BPS211","code":"BPS 211","title":"Health and Safety in Business Environment","lecturer":"Dr. Benjamin Bugri","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 102","groups":[]}],"flex":false}
  ],
  "B.Tech Rehabilitation Engineering": [
   {"key":"RHE207","code":"RHE 207","title":"Basic Electronics","lecturer":"Mr. Felix Ofosuhene Djan","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE201","code":"RHE 201","title":"Physical Medicine and Rehabilation I","lecturer":"Mr. Sampson Amaonsah","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE209","code":"RHE 209","title":"Strength of Materials","lecturer":"Mr. Felix Ofosuhene Djan","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"MTH201","code":"MTH 201","title":"Engineering Mathematics III","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE205","code":"RHE 205","title":"Orthopedics and Prosthetics","lecturer":"Mr. Sampson Amaonsah","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"FE 325/326","groups":["A"]}],"flex":false},
   {"key":"RHE203","code":"RHE 203","title":"Biomaterial and Artificial Organs","lecturer":"Mr. Sampson Amaonsah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"FE 325/326","groups":["A"]}],"flex":false}
  ],
  "B.Tech Secretaryship & Management Studies": [
   {"key":"BSM211","code":"BSM 211","title":"Records and Information Management","lecturer":"Ms. Mavis Ako","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"BM 201 (SMS COMP. LAB)","groups":[]}],"flex":false},
   {"key":"BSM205","code":"BSM 205","title":"Lexis and Structure","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM207","code":"BSM 207","title":"Secretarial French for Communication Mr. David Asante Danso","lecturer":"","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM209","code":"BSM 209","title":"Business Communication","lecturer":"Mr. Xiaaba Yidana","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM215","code":"BSM 215","title":"Principles of Management","lecturer":"Dr. Stella Kusi Somuah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM201","code":"BSM 201","title":"Word Processing","lecturer":"Dr. Regina Bekoe","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 201 (SMS COMP. LAB)","groups":[]}],"flex":false},
   {"key":"BSM203","code":"BSM 203","title":"Introduction to Social Psychology","lecturer":"Dr. Isaac A. Sarfo","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM213","code":"BSM 213","title":"Management Accounting","lecturer":"Mr. Maxwell Owusu","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"AD 203","groups":[]}],"flex":false}
  ],
  "B.Tech Statistics": [
   {"key":"BSTA213","code":"BSTA 213","title":"Modern Algebra","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Monday","Wednesday"],"start":"06:00","end":"08:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA217","code":"BSTA 217","title":"Demography II","lecturer":"Justine Gbang","sessions":[{"days":["Monday","Wednesday"],"start":"08:00","end":"10:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA210","code":"BSTA 210","title":"Calculus","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Monday","Wednesday"],"start":"14:00","end":"16:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA211","code":"BSTA 211","title":"Probability Distribution II","lecturer":"Prof. Enock Minta Ampaw","sessions":[{"days":["Monday","Wednesday"],"start":"16:00","end":"18:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA215","code":"BSTA 215","title":"Data Analytics I","lecturer":"Dr. Akuffo Buckman","sessions":[{"days":["Thursday","Friday"],"start":"06:00","end":"08:00","venue":"Stats Comp. Lab","groups":["A"]}],"flex":false},
   {"key":"BSTA219","code":"BSTA 219","title":"Sample Survey","lecturer":"Dr. Boakye Agyemang","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"AS 203","groups":["A"]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"AS 208","groups":["A"]}],"flex":false}
  ],
  "B.Tech Sustainable Water and Sanitation Management": [
   {"key":"ENMT205","code":"ENMT 205","title":"Environmental Law and Policy","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT201","code":"ENMT 201","title":"Solid Waste Management I","lecturer":"Dr. Yaw O. Mante","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT213","code":"ENMT 213","title":"Environmental Microbiology","lecturer":"Dr. Feizel Aryee","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"ENMT212","code":"ENMT 212","title":"GIS and Data Management","lecturer":"Mr. Ishmeal Bekoea","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"SWSM211","code":"SWSM 211","title":"Surface Water Hydrology","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"SWSM209","code":"SWSM 209","title":"Sustainable Development","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"ENMT203","code":"ENMT 203","title":"Water Resources Management","lecturer":"Dr. Samuel Obiri","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"BFRE201","code":"BFRE 201","title":"French","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"AS 203","groups":["A"]}],"flex":false}
  ],
  "B.Tech Telecommunication Engineering": [
   {"key":"BTEL271P","code":"BTEL 271","title":"Practical Module III","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"Mechatronics Lab","groups":["A"]}],"flex":false},
   {"key":"BTEL257","code":"BTEL 257","title":"Telecom, Policy and Regulations","lecturer":"Simon Amonovi","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"BTEL227","code":"BTEL 227","title":"Control Systems","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"BTEL267","code":"BTEL 267","title":"Data Communication and Computer Network","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"08:00","end":"11:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTEL263","code":"BTEL 263","title":"Digital Communication","lecturer":"Lord Tetteh Anertei","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BTEL251","code":"BTEL 251","title":"Python Programming","lecturer":"Dr. Mustapha Adamu","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"MATH251","code":"MATH 251","title":"Ordinary Differential Equations","lecturer":"Mr. Adane A. Akaboha","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"AS 103","groups":["A"]}],"flex":false}
  ],
  "B.Tech Welding & Fabrication": [
   {"key":"WFE221","code":"WFE 221","title":"Machine Design","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"MATH211","code":"MATH 211","title":"Differential Equation & Laplace Transform","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE241","code":"WFE 241","title":"Strength of Materials","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 325/326","groups":[]}],"flex":false},
   {"key":"WFE251","code":"WFE 251","title":"Welding Metallurgy","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE261","code":"WFE 261","title":"Material Testing Laboratory","lecturer":"Ms. Gladys Perpetual Awudi","sessions":[{"days":["Thursday"],"start":"14:00","end":"18:00","venue":"Mech. Lab","groups":[]}],"flex":false},
   {"key":"WFE271","code":"WFE 271","title":"Basic Electronics","lecturer":"Mr. Kwasi Dogbe","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE213","code":"WFE 213","title":"Introduction to Computer Aided Design","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false}
  ],
  "BSc Public Administration": [
   {"key":"BPA203","code":"BPA 203","title":"Organisational Behaviour","lecturer":"Mr. Bernard Baba Ambotumah","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"BPA201","code":"BPA 201","title":"Administration and Resource Management","lecturer":"Dr. Isaac Asare Bediako","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"BPA209","code":"BPA 209","title":"Logic and Critical Thinking","lecturer":"Dr. Edward Asnate","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"BPA207","code":"BPA 207","title":"Introduction to Accounting","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AD 205","groups":[]}],"flex":false},
   {"key":"BPA205","code":"BPA 205","title":"Management and Leadership in Public Organisation","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"AD 205","groups":[]}],"flex":false}
  ],
  "Catering Certificate II": [
   {"key":"HOS211","code":"HOS 211","title":"Principles of Catering II","lecturer":"Ms. Barbara Addo-Kesse","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"FTC242","code":"FTC 242","title":"Social Studies","lecturer":"Dr. Stephen Ababio","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"LARGESCALE7FDFP","code":"","title":"Large Scale / Small Scale / F & B/ Food Prod (Practicals)","lecturer":"","sessions":[{"days":["Tuesday"],"start":"06:00","end":"20:00","venue":"Kitchen / Restaurant","groups":[]}],"flex":false},
   {"key":"FIC223","code":"FIC 223","title":"Integrated Science","lecturer":"","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"FTC246","code":"FTC 246","title":"Englsh Language","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"CLT202","code":"CLT 202","title":"Computer Literacy","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"BM 201(SMS COMP. LAB.)","groups":[]}],"flex":false},
   {"key":"HOS209","code":"HOS 209","title":"Hospitality Opeerations II","lecturer":"Mrs. Grace Selorm Nartey","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"HOS213","code":"HOS 213","title":"Food Production II","lecturer":"Mrs. Grace Owusu Gyasi","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"SGS T5","groups":[]}],"flex":false},
   {"key":"HOS221","code":"HOS 221","title":"Culinary Terms","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Friday"],"start":"07:00","end":"09:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"FMC245","code":"FMC 245","title":"Mathematics","lecturer":"","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP211","code":"ETP 211","title":"Entrepreneurship","lecturer":"Eugene Oware Koranteng","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"SGS T3","groups":[]}],"flex":false}
  ],
  "DBA": [
   {"key":"DBA213","code":"DBA 213","title":"Office Management","lecturer":"Mr. Micheal Acheampong","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DBA209","code":"DBA 209","title":"Corporate Governance","lecturer":"Mr. Bernard Baba Ambotumah","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DBA207","code":"DBA 207","title":"Human Resources Management","lecturer":"Ms. Vivian Louise Akpalu","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"DBA203","code":"DBA 203","title":"Business Policy and Strategy","lecturer":"Dr. Isaac Asare Bediako","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"DBA201","code":"DBA 201","title":"Business Communication","lecturer":"Mr. Bernard Baba Ambotumah","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"DBA205","code":"DBA 205","title":"Entrepreneurship Development","lecturer":"Nelson Owusu Boadi","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 205","groups":[]}],"flex":false}
  ],
  "DBS Accounting": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS202A","code":"DBS 202A","title":"Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"BM 206","groups":[]},{"days":["Friday"],"start":"13:00","end":"15:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS206A","code":"DBS 206A","title":"Office Practice Administration III","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS F4","groups":[]},{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Banking & Finance": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Entrepreneurship": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Information Technology": [
   {"key":"DBS210A","code":"DBS 210A","title":"Information Technology III","lecturer":"Samuel Tawiah","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S1","groups":["A","B"]},{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"SGS S4","groups":["A","B"]},{"days":["Friday"],"start":"15:00","end":"17:00","venue":"SGS S2","groups":["A","B"]}],"flex":false},
   {"key":"DBS211A","code":"DBS 211A","title":"Information Sysytems III","lecturer":"Mr. Jonathan Amoah","sessions":[{"days":["Tuesday"],"start":"07:00","end":"09:00","venue":"SGS S1","groups":["A","B"]}],"flex":false},
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Mr. Frank Ahiale","sessions":[{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"SGS S5","groups":["A","B"]},{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":["A","B"]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"18:00","end":"20:00","venue":"SGS S5","groups":["A","B"]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"CCB 002","groups":["A","B"]},{"days":["Friday"],"start":"12:00","end":"14:00","venue":"FBMS Theatre","groups":["A","B"]}],"flex":false},
   {"key":"DBS206A","code":"DBS 206A","title":"Office Practice Administration III","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS F4","groups":["A","B"]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"SGS T1","groups":["A","B"]}],"flex":false}
  ],
  "DBS Management": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS213A","code":"DBS 213A","title":"Business Management III-Samuel Boadi","lecturer":"","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS T5","groups":[]},{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"SGS T2","groups":[]}],"flex":false},
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Marketing": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS208A","code":"DBS 208A","title":"Principles of Marketing III","lecturer":"Dr. Anne Renner","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"BM 210","groups":[]},{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Purchasing & Supply": [
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Mr. Frank Ahiale","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS S5","groups":[]},{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS209A","code":"DBS 209A","title":"Stores Administration III","lecturer":"Mr. Frank Asare","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"SGS S1","groups":[]},{"days":["Friday"],"start":"09:00","end":"11:00","venue":"SGS S2","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Secretaryship": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS201A","code":"DBS 201A","title":"Typing III","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"Typing Pool","groups":[]},{"days":["Friday"],"start":"06:00","end":"08:00","venue":"Typing Pool","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS206A","code":"DBS 206A","title":"Office Practice Administration III","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS F4","groups":[]},{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"DBS207A","code":"DBS 207A","title":"Shorthand III","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"BM 208","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DBS Statistics": [
   {"key":"DBS203A","code":"DBS 203A","title":"Business Communication III","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS S2","groups":[]},{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS212A","code":"DBS 212A","title":"Fundamentals of Accounting III","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS S4","groups":[]},{"days":["Friday"],"start":"11:00","end":"13:00","venue":"SGS S4","groups":[]}],"flex":false},
   {"key":"DBS205A","code":"DBS 205A","title":"Law III","lecturer":"Mr. Dennis Sedofia Trebarh","sessions":[{"days":["Tuesday","Thursday"],"start":"06:00","end":"08:00","venue":"SGS S5","groups":[]}],"flex":false},
   {"key":"DBS204A","code":"DBS 204A","title":"Economics III","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":[]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":[]}],"flex":false}
  ],
  "DPA": [
   {"key":"DPA209","code":"DPA 209","title":"Corporate Governance","lecturer":"Dr. D.A. Agyemfour Sarpong","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DPA205","code":"DPA 205","title":"Public Sector Accounting and Finance","lecturer":"Dr. Evans Agalega","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DPA203","code":"DPA 203","title":"Public Administration in Ghana","lecturer":"Mr. Macclean Lovelace Doodu","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DPA211","code":"DPA 211","title":"Fundamentals of ICT and E-Governance","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DPA201","code":"DPA 201","title":"Fundamentals of Ethics of Administration","lecturer":"Ms. Vivian Louise Akpalu","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"DPA207","code":"DPA 207","title":"Business and Adminstrative Communication Rev. Paul Baah","lecturer":"","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 210","groups":[]}],"flex":false}
  ],
  "DPR": [
   {"key":"PR201","code":"PR 201","title":"News Writing and Reporting","lecturer":"Mr. Peter Mwinwelle","sessions":[{"days":["Monday"],"start":"07:00","end":"10:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"PR207","code":"PR 207","title":"Coporate Communication","lecturer":"Mr. Richard Amoasi","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"PR211","code":"PR 211","title":"Entrepreurship I","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"PR205","code":"PR 205","title":"Social Marketing","lecturer":"Joy Manteaw","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS T3","groups":[]}],"flex":false},
   {"key":"PR203","code":"PR 203","title":"Journalistics Writing","lecturer":"Solomon Ernest Mensah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"PR213","code":"PR 213","title":"Event Management","lecturer":"Ms. Ruth Asabea Addo","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS T4","groups":[]}],"flex":false},
   {"key":"PR209","code":"PR 209","title":"Media Engagement","lecturer":"Solomon Ernest Mensah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS S3","groups":[]}],"flex":false}
  ],
  "Diploma Fashion & Textile": [
   {"key":"DFT209","code":"DFT 209","title":"Basic Fashion Accessories I","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"SGS LR","groups":[]}],"flex":false},
   {"key":"DFT205","code":"DFT 205","title":"Basic Fashion Illustration","lecturer":"Mr. Mr. Samuel Osei Sarpong","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"DFT","code":"DFT","title":"Basic Fashion History","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"DFT207","code":"DFT 207","title":"Basic Fabric Dyeng","lecturer":"Mr. Reindolf Baafi","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"BM 110","groups":[]}],"flex":false},
   {"key":"DFT211","code":"DFT 211","title":"Clothing Manufacturing Theory II","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"FDFT201","code":"FDFT 201","title":"Pattern Drafting III","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS LR 1","groups":[]}],"flex":false},
   {"key":"FDFT203","code":"FDFT 203","title":"Garment Construction III","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS LR 2","groups":[]}],"flex":false}
  ],
  "Fashion Certificate II": [
   {"key":"FTA243P","code":"FTA/FTC 243","title":"Garment Construction Practical / Modelling and Draping","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"SGS LR 2","groups":[]}],"flex":false},
   {"key":"FTA238","code":"FTA 238 / FTC 238","title":"Textiles","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FMC245","code":"FMC 245","title":"Mathematics","lecturer":"Dr. Asare Gyasi-Agyei","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA241","code":"FTA/FTC 241","title":"Course Work","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"ETP211","code":"ETP 211","title":"Entrepreneurship","lecturer":"Eugene Oware Koranteng","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC242","code":"FTC 242","title":"Social Studies","lecturer":"Michael Atakro","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FIC223","code":"FIC 223","title":"Integrated Science","lecturer":"Mr. Samuel Cobby","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC244","code":"FTC 244 / FTA 244","title":"Millinery and Accessories","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Thursday"],"start":"07:00","end":"10:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA236","code":"FTA 236 / FTC 236","title":"Fashion Design Processes","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTC226","code":"FTC 226","title":"English","lecturer":"Dr. Clara Ofosua Frempong","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA247","code":"FTA 247 / FTC 247","title":"Tailoring","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"BM 103","groups":[]}],"flex":false},
   {"key":"FTA241B","code":"FTA/FTC 241","title":"Pattern Drafting and Adaptation","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"SGS LR 3","groups":[]}],"flex":false},
   {"key":"FTA243","code":"FTA 243 / FTC 242","title":"Garment Construction Theory","lecturer":"Ms. Nkornoo Rose Selasi","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS LR 1","groups":[]}],"flex":false}
  ],
  "Graphic Design": [
   {"key":"BGD203","code":"BGD 203","title":"Design for Digital Communication","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD213","code":"BGD 213","title":"Research Methods II","lecturer":"Mr. Juctice Koranteng","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD209","code":"BGD 209","title":"Introduction to Photography","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD205","code":"BGD 205","title":"Analytical Figure Drawing","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BGD201","code":"BGD 201","title":"Digital Graphics Software","lecturer":"Mr. Samuel Osei Sarpong","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"BGD215","code":"BGD 215","title":"Entrepreneurship in Graphic Art","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD211","code":"BGD 211","title":"Advertising Technology","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS F2","groups":[]}],"flex":false}
  ],
  "HND Accountancy": [
   {"key":"ACCT211","code":"ACCT 211","title":"Quantitative Methods","lecturer":"Mr. Emmanuel Frimpong","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT","code":"ACCT","title":"Management Information Systems","lecturer":"Prof. Martin Offei Otu","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT205","code":"ACCT 205","title":"Company and Partnership Law","lecturer":"Mr. Edward Mensah","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT201","code":"ACCT 201","title":"Financial Accounting I","lecturer":"Dr. Victor Curtis Lartey","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT209","code":"ACCT 209","title":"Entrepreneurship I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT203","code":"ACCT 203","title":"Public Sector Accounting","lecturer":"Dr. Paul Kwasi Apreku-Djan","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"BM 203","groups":["A","B"]}],"flex":false}
  ],
  "HND Automotive Engineering": [
   {"key":"AME209","code":"AME 209","title":"Suspension and Braking Systems","lecturer":"Mr. John Abban","sessions":[{"days":["Monday"],"start":"06:00","end":"11:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME203","code":"AME 203","title":"Climate Control Systems","lecturer":"Mr. Felix Amoasi","sessions":[{"days":["Monday"],"start":"13:00","end":"18:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME201","code":"AME 201","title":"Electrical and Monitoring Systems","lecturer":"Mr. Ebenezer Kwadjo Dankyi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"12:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME211","code":"AME 211","title":"Mechanics of Machines","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME205","code":"AME 205","title":"Fundamentals of Fluid Mechanics","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"AS 203","groups":["A"]}],"flex":false},
   {"key":"AME207","code":"AME 207","title":"Automotive Workshop Management I","lecturer":"Rev. George Bright Gyamfi","sessions":[{"days":["Wednesday"],"start":"12:00","end":"16:00","venue":"AS 203","groups":["A"]}],"flex":false}
  ],
  "HND Biomedical Engineering": [
   {"key":"BME201","code":"BME 201","title":"Basic Pathology and Microbiology LAB","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"CLINICALROF565","code":"","title":"Clinical Rotation","lecturer":"","sessions":[{"days":["Tuesday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]}],"flex":true},
   {"key":"BME207","code":"BME 207","title":"Applied Medical Instrumentation II","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME209","code":"BME 209","title":"Basic Pathology and Microbiology","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME217","code":"BME 217","title":"Medical Equipment Technology","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME215","code":"BME 215","title":"Research Method","lecturer":"Ms. Mavis Adamki","sessions":[{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"AS 20","groups":["A"]}],"flex":false},
   {"key":"BME203","code":"BME 203","title":"Introduction to Bioinformatics","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME213","code":"BME 213","title":"Strength of Materials","lecturer":"Mr. Felix Ofosuhene Djan","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME205","code":"BME 205","title":"Differential Equation","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME215B","code":"BME 215","title":"Biomaterials and Artificial Organs","lecturer":"Ms. Christiana Narkie Mensah","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AS 201","groups":["A"]}],"flex":false}
  ],
  "HND Building Technology": [
   {"key":"BUT209P","code":"BUT 209","title":"Construction Technology III Practical","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"BUT203P","code":"BUT 203","title":"Land Surveying II Practical","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"BUT201","code":"BUT 201","title":"Building Service I","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"BUT209","code":"BUT 209","title":"Construction Technology III","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"BUT213","code":"BUT 213","title":"Site Organisation and Procedures","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Tuesday"],"start":"08:00","end":"11:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT207","code":"BUT 207","title":"Measurement Ofconstructioon Works I","lecturer":"Mr. Michael Mayebi","sessions":[{"days":["Tuesday"],"start":"13:00","end":"15:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT205","code":"BUT 205","title":"Strength of Materials III","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT211","code":"BUT 211","title":"Construction Estimating I","lecturer":"Mr. Michael Mayebi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT201P","code":"BUT 201","title":"Building Service I Practical","lecturer":"Mr. Isaac Ayitey","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"Field","groups":["A"]}],"flex":false},
   {"key":"BUT219","code":"BUT 219","title":"Construction Accounting","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT203","code":"BUT 203","title":"Land Surveying II","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Wednesday"],"start":"16:00","end":"18:00","venue":"FE 227/228","groups":["A"]}],"flex":false},
   {"key":"BUT217","code":"BUT 217","title":"Environmental Impact of Construction Activities","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"FE 227/228","groups":["A"]}],"flex":false}
  ],
  "HND Civil Engineering": [
   {"key":"CVE201","code":"CVE 201","title":"Structural Analysis","lecturer":"Mr. Shadrak Osei Brew","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE209","code":"CVE 209","title":"Civil Engineering Drawing II","lecturer":"Marcos Aboagye","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE211","code":"CVE 211","title":"Engineering Hydraulics","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE213","code":"CVE 213","title":"Site Organisational Studies","lecturer":"Mr. Samuel Yaw Asante","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE215","code":"CVE 215","title":"Computer Applications","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"CVE203","code":"CVE 203","title":"Soil Mechanics","lecturer":"Mr. Samuel Yaw Asante","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE205","code":"CVE 205","title":"Civil Engineering Construction II","lecturer":"Mr. Adubofour Frimpong","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE207","code":"CVE 207","title":"Engineering Surveying","lecturer":"Prof. Clement Nyamekye","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"FE 225/226","groups":["A"]}],"flex":false}
  ],
  "HND Computer Science": [
   {"key":"CSD201","code":"CSD 201","title":"Introduction to Algorithms","lecturer":"Dr. Kwesi Hughes-Lartey","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD307","code":"CSD 307","title":"IT Project Management","lecturer":"Dr. Benjamin Kwofie","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"MATH207","code":"MATH 207","title":"Probalibity and Statistics","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD209","code":"CSD 209","title":"Computer Organisation & Archtecture","lecturer":"Mr. Solomon Anab","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD211","code":"CSD 211","title":"Information Systems","lecturer":"Ms. Sefakor Awuramaa Adabunu","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS S5","groups":["A","B"]}],"flex":false},
   {"key":"CSD203","code":"CSD 203","title":"Object Oriented Programmng with C++","lecturer":"Mr. Collinson Colin Agbesi","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"COMP. LAB 1","groups":["A","B"]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Control Systems)": [
   {"key":"EEE227","code":"EEE 227","title":"Introduction to Computer Technology","lecturer":"Simon Amonovi","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE225","code":"EEE 225","title":"Measurement and Instrumentation","lecturer":"Akua Achiaa","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE211","code":"EEE 211","title":"Telecommunication I","lecturer":"Simon Amonovi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE231","code":"EEE 231","title":"Electrical Machines II","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE241","code":"EEE 241","title":"Power Systems I","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"MATH211","code":"MATH 211","title":"Engineering Mathematics III","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE207","code":"EEE 207","title":"Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE243","code":"EEE 243","title":"Electrical Engineering LAB III (Telecom I LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245","code":"EEE 245","title":"Electrical Engineering LAB IV (Elect Machines I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE243B","code":"EEE 243","title":"Electrical Engineering LAB III (Digital Electronics LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245B","code":"EEE 245","title":"Electrical Engineering LAB IV (Power Systems I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Medical Equipment)": [
   {"key":"EEE227","code":"EEE 227","title":"Introduction to Computer Technology","lecturer":"Simon Amonovi","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE225","code":"EEE 225","title":"Measurement and Instrumentation","lecturer":"Akua Achiaa","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE211","code":"EEE 211","title":"Telecommunication I","lecturer":"Simon Amonovi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE231","code":"EEE 231","title":"Electrical Machines II","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE241","code":"EEE 241","title":"Power Systems I","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"MATH211","code":"MATH 211","title":"Engineering Mathematics III","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE207","code":"EEE 207","title":"Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE243","code":"EEE 243","title":"Electrical Engineering LAB III (Telecom I LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245","code":"EEE 245","title":"Electrical Engineering LAB IV (Elect Machines I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE243B","code":"EEE 243","title":"Electrical Engineering LAB III (Digital Electronics LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245B","code":"EEE 245","title":"Electrical Engineering LAB IV (Power Systems I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Power Systems)": [
   {"key":"EEE227","code":"EEE 227","title":"Introduction to Computer Technology","lecturer":"Simon Amonovi","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE225","code":"EEE 225","title":"Measurement and Instrumentation","lecturer":"Akua Achiaa","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE211","code":"EEE 211","title":"Telecommunication I","lecturer":"Simon Amonovi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE231","code":"EEE 231","title":"Electrical Machines II","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE241","code":"EEE 241","title":"Power Systems I","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"MATH211","code":"MATH 211","title":"Engineering Mathematics III","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE207","code":"EEE 207","title":"Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE243","code":"EEE 243","title":"Electrical Engineering LAB III (Telecom I LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245","code":"EEE 245","title":"Electrical Engineering LAB IV (Elect Machines I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE243B","code":"EEE 243","title":"Electrical Engineering LAB III (Digital Electronics LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245B","code":"EEE 245","title":"Electrical Engineering LAB IV (Power Systems I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Telecommunications)": [
   {"key":"EEE227","code":"EEE 227","title":"Introduction to Computer Technology","lecturer":"Simon Amonovi","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE225","code":"EEE 225","title":"Measurement and Instrumentation","lecturer":"Akua Achiaa","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE211","code":"EEE 211","title":"Telecommunication I","lecturer":"Simon Amonovi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE231","code":"EEE 231","title":"Electrical Machines II","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE241","code":"EEE 241","title":"Power Systems I","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"MATH211","code":"MATH 211","title":"Engineering Mathematics III","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE207","code":"EEE 207","title":"Digital Electronics","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"EEE243","code":"EEE 243","title":"Electrical Engineering LAB III (Telecom I LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245","code":"EEE 245","title":"Electrical Engineering LAB IV (Elect Machines I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE243B","code":"EEE 243","title":"Electrical Engineering LAB III (Digital Electronics LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE245B","code":"EEE 245","title":"Electrical Engineering LAB IV (Power Systems I LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false}
  ],
  "HND Energy Systems Engineering": [
   {"key":"ESE207","code":"ESE 207","title":"Thermo-Chemical Biomas Conversion","lecturer":"Mr. Emmanuel Okoh Agyemang","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE215","code":"ESE 215","title":"Biogas Production and Utilization II","lecturer":"Prof. Richard Arthur","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE201","code":"ESE 201","title":"Hydroelectric Power Systems II","lecturer":"Mr. Maxwell Quaquah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE205","code":"ESE 205","title":"Photovoltaic Technology","lecturer":"Prof. Divine Atsu","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE213","code":"ESE 213","title":"Energy Systems Laboratory II","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"BM 110/ENERGY LAB","groups":["A"]}],"flex":false},
   {"key":"ESE203","code":"ESE 203","title":"Wind Energy Systems I","lecturer":"Mr. Isaac Kwasi Yankey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE217","code":"ESE 217","title":"Fuel Cell and Energy Storage Technology","lecturer":"Dr. Enoch Asante","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ESE211","code":"ESE 211","title":"Applied Electronics for Energy Systems","lecturer":"Dr. Kofi Nyarko Ampaw","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"MATH201","code":"MATH 201","title":"Engineering Mathematics I","lecturer":"Dr. Enoch Asante","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"AD 204","groups":["A"]}],"flex":false}
  ],
  "HND Environmental Management Technology": [
   {"key":"EMT231","code":"EMT 231","title":"Basic Electronics","lecturer":"Mr. Michael Afriyie","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT235","code":"EMT 235","title":"Environmental Law and Policy","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"BM 208","groups":["A"]}],"flex":false},
   {"key":"EMT241","code":"EMT 241","title":"Environmental Impact Assessment I","lecturer":"Mr. Stephen Tsike","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT239","code":"EMT 239","title":"Occupational Health and Safety","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT243","code":"EMT 243","title":"Environmental Quality Qualty I","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"EMT233","code":"EMT 233","title":"Climate Change","lecturer":"Dr. Linda Appiah Boamah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT237","code":"EMT 237","title":"Water Resource Management","lecturer":"Dr. Frimpomah Baa-Poku","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"AS 206","groups":["A"]}],"flex":false}
  ],
  "HND Fashion & Textile": [
   {"key":"FDT205","code":"FDT 205","title":"Introduction to Corel Drawing","lecturer":"Mr. Reindolf Baafi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"SMS COMP. LAB (BM 201)","groups":["A","B"]}],"flex":false},
   {"key":"FDT211","code":"FDT 211","title":"Chemical Process and Dyeing","lecturer":"Ms. Matilda Dego","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 108","groups":["A","B"]}],"flex":false},
   {"key":"FDT207","code":"FDT 207","title":"Research Methods","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Thursday"],"start":"07:00","end":"09:00","venue":"BM 108","groups":["A","B"]}],"flex":false},
   {"key":"FDT201","code":"FDT 201","title":"Introduction to Pattern Technology","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Thursday"],"start":"10:00","end":"13:00","venue":"SGS LR 3","groups":["A","B"]}],"flex":false},
   {"key":"FDT213","code":"FDT 213","title":"Beauty Culture","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"BM 108","groups":["A","B"]}],"flex":false},
   {"key":"FDT209","code":"FDT 209","title":"Creative Design and Working Drawing","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"SGS LR 3","groups":["A","B"]}],"flex":false},
   {"key":"FDT203","code":"FDT 203","title":"Introduction to Sewing Technology","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Friday"],"start":"10:00","end":"13:00","venue":"SGS LR 2","groups":["A","B"]}],"flex":false}
  ],
  "HND Food Technology": [
   {"key":"FTP253","code":"FTP 253","title":"Basic Food Safety","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"FTP243","code":"FTP 243","title":"Introduction to Food Microbiology","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"08:00","end":"11:00","venue":"BM 208","groups":[]}],"flex":false},
   {"key":"FTP233","code":"FTP 233","title":"Food Processing and Preservation Dr. Vida Opoku Edusei /Mr. Maxwell Adu","lecturer":"","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"FTP263","code":"FTP 263","title":"Postharvest Technology","lecturer":"Mr. Eric Frimpong / Solomon Anim","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"FTP213","code":"FTP 213","title":"Food Chemistry I","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"FTP223","code":"FTP 223","title":"Principles of Food Analysis","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"FTP233P","code":"FTP 233","title":"Food Processing and Preservation Practical","lecturer":"Dr. Vida Opoku Edusei / Mr. Maxwell Adu","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"FTP213P","code":"FTP 213","title":"Food Chemistry I Practicals","lecturer":"Dr. Adolf Oti-Boakye / Mr. Emmanuel Tei-Mensah","sessions":[{"days":["Thursday"],"start":"13:00","end":"15:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"FTP223P","code":"FTP 223","title":"Principles of Bioprocesss Engineering Practical","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Friday"],"start":"11:00","end":"13:00","venue":"Laboratory","groups":[]}],"flex":false}
  ],
  "HND Hospitality Management": [
   {"key":"SCN233","code":"SCN 233","title":"Food Technology","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"SGS F5","groups":["A","B"]}],"flex":false},
   {"key":"FREN203","code":"FREN 203","title":"Hospitality French","lecturer":"Mr. Ransford Klinogo","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"SGS F5","groups":["A","B"]}],"flex":false},
   {"key":"HCM243P","code":"HCM 243","title":"Accommodation Operation III Practicals","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Monday"],"start":"13:00","end":"16:00","venue":"KTU Guest House / Field","groups":["A","B"]}],"flex":false},
   {"key":"SCN233P","code":"SCN 233","title":"Food Technology Practical","lecturer":"Dr. Joseph Ahima / Ms. Comfort Kumi","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"Laboratory","groups":["A","B"]}],"flex":false},
   {"key":"HCM223","code":"HCM 223","title":"Food and Beverage Service III","lecturer":"Ms. Beatrice Afari / Mrs. Grace Nartey","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM213","code":"HCM 213","title":"Food Production Operation III-Barbara Addo-Kesse/ Ms. Comfort Kumi","lecturer":"","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"ACT203","code":"ACT 203","title":"Hospitality Accounting","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM243","code":"HCM 243","title":"Accommodation Operation III","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Thursday"],"start":"10:00","end":"12:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM253","code":"HCM 253","title":"Introduction to Tourism","lecturer":"Mr. Bright Danquah","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM253P","code":"HCM 253","title":"Introduction to Tourism Practicals","lecturer":"Mr. Bright Danquah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"Field","groups":["A","B"]}],"flex":false},
   {"key":"HCM223B","code":"HCM 223","title":"Food and Beverage Service III","lecturer":"Ms. Beatrice Afari / Mrs. Grace Nartey,hcm 213 Food Production Operation III-Barbara Addo-Kesse / Ms. Comfort Kumi","sessions":[{"days":["Friday"],"start":"06:00","end":"20:00","venue":"Hospitality Kitchen","groups":["A","B"]}],"flex":false}
  ],
  "HND Marketing": [
   {"key":"MKT213","code":"MKT 213","title":"Management Information for Marketing","lecturer":"Prof. Edward Markwei Martey","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT205","code":"MKT 205","title":"Business Law","lecturer":"Mr. Nana Yaw Ofori Gyasi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT201","code":"MKT 201","title":"Entrepreneurship I","lecturer":"Dr. Bernice Gligah","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT209","code":"MKT 209","title":"Consumer Behaviour I","lecturer":"Dr. Joseph Frempong","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT205B","code":"MKT 205","title":"Research Methods","lecturer":"Dr. Abena Abraham","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT203","code":"MKT 203","title":"Financial Accounting","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT211","code":"MKT 211","title":"Service Marketing","lecturer":"Dr. George Aboagye Agyeman","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"MKT207","code":"MKT 207","title":"Principles of Management","lecturer":"Dr. Wisdom Apedo Deku","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"BM 203","groups":["A","B"]}],"flex":false}
  ],
  "HND Mechanical Engineering (Plant)": [
   {"key":"MCE241","code":"MCE 241","title":"Computer Aided Design I (CAD)","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"MATH213","code":"MATH 213","title":"Differential Equations","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE243","code":"MCE 243","title":"Mechanics of Fluids I","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE213","code":"MCE 213","title":"Machine Design","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE233","code":"MCE 233","title":"Mechanics of Machines III","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE293","code":"MCE 293","title":"Material Technology","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE235","code":"MCE 235","title":"Internal Combustion Engines","lecturer":"Collins L..a. Quansah","sessions":[{"days":["Wednesday"],"start":"16:00","end":"19:00","venue":"AS 203","groups":[]}],"flex":false},
   {"key":"MCE263","code":"MCE 263","title":"Manufacturing Technology","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Thursday"],"start":"08:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false}
  ],
  "HND Mechanical Engineering (Production)": [
   {"key":"MCE241","code":"MCE 241","title":"Computer Aided Design I (CAD)","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"MATH213","code":"MATH 213","title":"Differential Equations","lecturer":"Mr. George Mensah Akpalu","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE243","code":"MCE 243","title":"Mechanics of Fluids I","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE213","code":"MCE 213","title":"Machine Design","lecturer":"Dr. Edward Ampaw","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE233","code":"MCE 233","title":"Mechanics of Machines III","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE293","code":"MCE 293","title":"Material Technology","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AS 205","groups":[]}],"flex":false},
   {"key":"MCE235","code":"MCE 235","title":"Internal Combustion Engines","lecturer":"Collins L..a. Quansah","sessions":[{"days":["Wednesday"],"start":"16:00","end":"19:00","venue":"AS 203","groups":[]}],"flex":false},
   {"key":"MCE263","code":"MCE 263","title":"Manufacturing Technology","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Thursday"],"start":"08:00","end":"11:00","venue":"AS 205","groups":[]}],"flex":false}
  ],
  "HND Networking & Management": [
   {"key":"MATH207","code":"MATH 207","title":"Probability and Statistics","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"CCB 302","groups":["A","B"]},{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 301","groups":["C","D"]}],"flex":false},
   {"key":"CSD209","code":"CSD 209","title":"Computer Organisation & Archtecture","lecturer":"Mr. Solomon Anab","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"CCB 302","groups":["C","D"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 302","groups":["A","B"]}],"flex":false},
   {"key":"CSD213","code":"CSD 213","title":"Computer Network Archtecture and Design","lecturer":"Dr. Bright Anibrika","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 301","groups":["A","B"]},{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 301","groups":["C","D"]}],"flex":false},
   {"key":"CSD201","code":"CSD 201","title":"Introduction to Algorithms","lecturer":"Dr. Kwasi Hughes Lartey","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 301","groups":["C","D"]},{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"CCB 301","groups":["A","B"]}],"flex":false},
   {"key":"CSD207","code":"CSD 207","title":"Data Communication & Networking I","lecturer":"Dr. Francis Botchey","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 301","groups":["A","B"]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 301","groups":["C","D"]}],"flex":false},
   {"key":"CSD211","code":"CSD 211","title":"Information Systems","lecturer":"Ms. Sefakor Awuramaa Adabunu","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 301","groups":["C","D"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 301","groups":["A","B"]}],"flex":false}
  ],
  "HND Postharvest Technology": [
   {"key":"PHT213","code":"PHT 213","title":"Durable Crop Storage","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"PHT209","code":"PHT 209","title":"Principles of Processing and Preservation","lecturer":"Mr. Eric Frimpong / Solomon Anim","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"PHT203","code":"PHT 203","title":"Food Process Engineering","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"BM 203","groups":[]}],"flex":false},
   {"key":"PHT201","code":"PHT 201","title":"Storage Structures","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"PHT205","code":"PHT 205","title":"Crop Drying","lecturer":"Mr. Augustine Asiedu Appiah / Mr. Slomon Anim","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"PHT207","code":"PHT 207","title":"Biodeterioration and Control I","lecturer":"Dr. Vida Opoku Edusei / Mr. Maxwell Adu","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"PHT211","code":"PHT 211","title":"Postharvest Processing Technology I","lecturer":"Mr. Eric Frimpong / Solomon Anim","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"BM 108","groups":[]}],"flex":false}
  ],
  "HND Purchasing & Supply Science": [
   {"key":"PUS201","code":"PUS 201","title":"Business and Public Administration I","lecturer":"Dr. Ricky Okine","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":["A","B"]}],"flex":false},
   {"key":"PUS205","code":"PUS 205","title":"Information Communication Technology I","lecturer":"Mr. Franklin A. Degadzor","sessions":[{"days":["Monday"],"start":"11:00","end":"13:00","venue":"FE 225/226","groups":["A","B"]}],"flex":false},
   {"key":"PUS211","code":"PUS 211","title":"Managing and Securing Supplies I","lecturer":"Dr. Frank Frimpong Ofosu","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"FE 223/224","groups":["A","B"]}],"flex":false},
   {"key":"PUS209","code":"PUS 209","title":"Public Procurement Practice and Contract","lecturer":"Dr. Agyekum Emmanuel","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":["A","B"]}],"flex":false},
   {"key":"PUS215","code":"PUS 215","title":"Negotiation in Procurement","lecturer":"Frank K. Takyi","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"FE 223/224","groups":["A","B"]}],"flex":false},
   {"key":"PUS203","code":"PUS 203","title":"Managing Purchasing and Supply Relations I","lecturer":"Elvis Ganyo","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"FE 225/226","groups":["A","B"]}],"flex":false},
   {"key":"PUS203B","code":"PUS 203","title":"Understanding Procurement Environment","lecturer":"Harrison Nuertey","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"FE 225/226","groups":["A","B"]}],"flex":false},
   {"key":"PUS207","code":"PUS 207","title":"Commercial Law I","lecturer":"Kwabena Amankwah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"FE 225/226","groups":["A","B"]}],"flex":false}
  ],
  "HND Secretaryship & Management Studies": [
   {"key":"SMS212","code":"SMS 212","title":"Records and Information Management","lecturer":"Mr. Xiaaba Yidana","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false},
   {"key":"SMS216","code":"SMS 216","title":"Advanaced Excel and Access Application","lecturer":"Dr. Mustapha Adamu","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false},
   {"key":"SMS215","code":"SMS 215","title":"Business Communication","lecturer":"Ms. Mavis Ako","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"SMS218","code":"SMS 218","title":"Principles of Marketing","lecturer":"Ms. Ruth Asabea Addo","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS213","code":"SMS 213","title":"Morphology and Semantics","lecturer":"Mr. Solomon Ernest Mensah","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS214","code":"SMS 214","title":"Law and Procedure of Meeting","lecturer":"Mr. Samuel Boadi","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS219","code":"SMS 219","title":"Quantitative Methods","lecturer":"Prof. Enock Minta Ampaw","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS217","code":"SMS 217","title":"Cost/Management Accounting","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS211","code":"SMS 211","title":"Advanced Text Processing","lecturer":"Mr. Isaac Kpabi","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]},{"days":["Thursday"],"start":"11:00","end":"13:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false}
  ]
 },
 "300": {
  "B.Tech Accountancy": [
   {"key":"BACT305","code":"BACT 305","title":"Public Sector Accounting and Finanace","lecturer":"Dr. Paul Kwasi Apreku-Djan","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 301","groups":[]}],"flex":false},
   {"key":"BACT301","code":"BACT 301","title":"Advanced Financial Reporting","lecturer":"Mr. Mawutorwu Doe","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"CCB 301","groups":[]}],"flex":false},
   {"key":"BACT311","code":"BACT 311","title":"International Trade Finanace","lecturer":"Dr. Francis Kwaku Kuma","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"CCB 301","groups":[]}],"flex":false},
   {"key":"BACT313","code":"BACT 313","title":"Entrepreneurship I","lecturer":"Mr. Eugene Oware Koranteng","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"FBMS Theatre","groups":[]}],"flex":false},
   {"key":"BACT303","code":"BACT 303","title":"Principles of Taxation","lecturer":"Dr. Evans Agalega","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 002","groups":[]}],"flex":false},
   {"key":"BACT309","code":"BACT 309","title":"Introduction to Computer Application in Accounting","lecturer":"Mr. Eugene Osei Bonso","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"THIN CLIENT LAB (GROUP 1)","groups":[]},{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"THIN CLIENT LAB (GROUP 2)","groups":[]}],"flex":false},
   {"key":"BACT309B","code":"BACT 309","title":"Managerial Economics","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"CCB 302","groups":[]}],"flex":false}
  ],
  "B.Tech Artificial Intelligence and Robotics": [
   {"key":"BAIR307","code":"BAIR 307","title":"Adavanced Robotics","lecturer":"Mr. Baah Fabian Kofi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR313","code":"BAIR 313","title":"Introduction to Image and Video Processing","lecturer":"Mr. Samuel Tawiah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR309","code":"BAIR 309","title":"Data Warehousing","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR311","code":"BAIR 311","title":"Research Methods in AI","lecturer":"Prof. Seth Alornyo","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR315","code":"BAIR 315","title":"Advanced Programming in Python","lecturer":"Dr. Mustapha Adamu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR305","code":"BAIR 305","title":"Internet of Things","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR301","code":"BAIR 301","title":"Data Science and Machine Learning","lecturer":"Mr. Felix Darko","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 112","groups":[]}],"flex":false},
   {"key":"BAIR303","code":"BAIR 303","title":"Application of AI","lecturer":"Mr. Samuel Tawiah","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"BM 112","groups":[]}],"flex":false}
  ],
  "B.Tech Automotive Engineering": [
   {"key":"AME373","code":"AME 373","title":"Reception Management","lecturer":"Rev. George Bright Gyamfi","sessions":[{"days":["Monday"],"start":"10:00","end":"13:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME377","code":"AME 377","title":"Research Methology I","lecturer":"Mr. John Abban","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME375","code":"AME 375","title":"Computer Programming for Engineers ( Python, R-Studio, Matlab)","lecturer":"Dr. Gabriel Kofi Osei I","sessions":[{"days":["Tuesday"],"start":"06:00","end":"10:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"AME371","code":"AME 371","title":"Transmission Line Diagnostics","lecturer":"Mr. Mattheew Monyo","sessions":[{"days":["Thursday"],"start":"06:00","end":"11:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME379","code":"AME 379","title":"Auto Gas Technology","lecturer":"Mr. Gabriel Godzi","sessions":[{"days":["Thursday"],"start":"15:00","end":"20:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"AME371B","code":"AME 371","title":"Design and Fabrication","lecturer":"Mr. Gabriel Godzi","sessions":[{"days":["Friday"],"start":"12:00","end":"14:00","venue":"SGS F1","groups":["A"]}],"flex":false},
   {"key":"ETP371","code":"ETP 371","title":"Entrepreneurship I","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Friday"],"start":"14:00","end":"16:00","venue":"SGS F1","groups":["A"]}],"flex":false}
  ],
  "B.Tech Biomedical Engineering": [
   {"key":"MTH301","code":"MTH 301","title":"Mathematics for Medical Imaging","lecturer":"Dr. Van Wellington Elloh","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME303","code":"BME 303","title":"Biomedical Signal Processing","lecturer":"Mr. Samuel Tsiboa Assumang","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME311","code":"BME 311","title":"Design and Development","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME309","code":"BME 309","title":"Medical Imaging Systems","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME301","code":"BME 301","title":"Applied Medical Instrumentation II","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME305","code":"BME 305","title":"Biomedical Signal Processing LAB","lecturer":"Mr. Ansah Ebenezer Kwame","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"BME307","code":"BME 307","title":"Applied Medical Instrumentation II LAB","lecturer":"Dr. Ebenezer Lartey Debrah","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (BST)": [
   {"key":"BSE301","code":"BSE 301","title":"Indoor Air Quality Engineering","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Tuesday"],"start":"08:00","end":"11:00","venue":"AS 1057","groups":["A"]}],"flex":false},
   {"key":"QSCP301","code":"QSCP 301","title":"Construction Works Procurement Management","lecturer":"Dr. John Cobbina","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"BTC303","code":"BTC 303","title":"Research Methodlogy","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"BTC301","code":"BTC 301","title":"Law of Contract","lecturer":"Mr. Gideon Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"BSE305","code":"BSE 305","title":"Electrical Power Systems Supply and Distribution","lecturer":"Mr. Evans Arhin","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BSE303","code":"BSE 303","title":"Hvacr 2","lecturer":"Mr. Stephen Sarfo","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 108","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (CTM)": [
   {"key":"CTM307","code":"CTM 307","title":"Sustainable Material and Green Building","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 002","groups":["A"]}],"flex":false},
   {"key":"CTM309","code":"CTM 309","title":"Civil Engineering Construction","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CTM303","code":"CTM 303","title":"Reinforced Concrate Design and Detailing","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"QSCP301","code":"QSCP 301","title":"Construction Works Procurement Management","lecturer":"Dr. John Cobbina","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"BTC303","code":"BTC 303","title":"Research Methodlogy","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"BTC301","code":"BTC 301","title":"Law of Contract","lecturer":"Mr. Gideon Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"CTM301","code":"CTM 301","title":"Component and Finishes","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"CTM305","code":"CTM 305","title":"Construction Planning and Control","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"CCB 201","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (QSCP)": [
   {"key":"QSCP303","code":"QSCP 303","title":"Measurement of Specialist Works","lecturer":"Mr. Michael Mayebi","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"CTM309","code":"CTM 309","title":"Civil Engineering Construction","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CTM303","code":"CTM 303","title":"Reinforced Concrate Design and Detailing","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"QSCP301","code":"QSCP 301","title":"Construction Works Procurement Management","lecturer":"Dr. John Cobbina","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"BTC303","code":"BTC 303","title":"Research Methodlogy","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"QSCP305","code":"QSCP 305","title":"Construction Estimating and Price Analysis","lecturer":"Mr. Emmanuel Wiribare","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BTC301","code":"BTC 301","title":"Law of Contract","lecturer":"Mr. Gideon Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"QSCP307","code":"QSCP 307","title":"Pre-Tender Cost Management","lecturer":"Mr. Emmanuel Wiribare","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"CTM301","code":"CTM 301","title":"Component and Finishes","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"CTM305","code":"CTM 305","title":"Construction Planning and Control","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"CCB 201","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (Real Estate)": [
   {"key":"REM301","code":"REM 301","title":"Information Management Systems","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"REM303","code":"REM 303","title":"Property Development Planning","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BTC303","code":"BTC 303","title":"Research Methodlogy","lecturer":"Prof. Jamal Mohammed","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"REM311","code":"REM 311","title":"Sustainable Housing Development","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"REM309","code":"REM 309","title":"Principles of Valuation 2","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BTC301","code":"BTC 301","title":"Law of Contract","lecturer":"Mr. Gideon Tettey Tetteh","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"CTM301","code":"CTM 301","title":"Component and Finishes","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"REM305","code":"REM 305","title":"Law of Succession and Trust","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"REM307","code":"REM 307","title":"Real Estate Finance and Investment Analysis","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"AS 103","groups":["A"]}],"flex":false}
  ],
  "B.Tech Civil Engineering": [
   {"key":"CEB311","code":"CEB 311","title":"Irrigation and Drainage Engineering","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB313","code":"CEB 313","title":"Drainage Engineering","lecturer":"Dr. Frank Owusu Adjei","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB305","code":"CEB 305","title":"Foundation Engineering","lecturer":"Dr. Agustine Lawer Korli","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"MATH301","code":"MATH 301","title":"Statistical Analysis","lecturer":"Mr. Adubofour Frimpong","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB301","code":"CEB 301","title":"Structural Design II","lecturer":"Mr. Michael Okine","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB303","code":"CEB 303","title":"Transportation Engineering","lecturer":"Mr. Kwame A.O. Agyekum","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB307","code":"CEB 307","title":"Environmental Quality Engineering Works","lecturer":"Dr. Frank Owusu Adjei","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"CEB309","code":"CEB 309","title":"Measurement of Civil Engineering Works","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"CCB 001","groups":["A"]}],"flex":false}
  ],
  "B.Tech Computer Science": [
   {"key":"BCS301","code":"BCS 301","title":"Open Source Technology","lecturer":"Dr. Mustapha Adamu","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 202","groups":["A","B"]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 202","groups":["C","D"]}],"flex":false},
   {"key":"BCS305","code":"BCS 305","title":"Computer Graphics","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":["C","D"]},{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"CCB 202","groups":["A","B"]}],"flex":false},
   {"key":"BCS303","code":"BCS 303","title":"Software Engineering","lecturer":"Dr. Ebenezer Komla Gavua","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"CCB 202","groups":["A","B"]},{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 202","groups":["C","D"]}],"flex":false},
   {"key":"BCS307","code":"BCS 307","title":"Computer Security","lecturer":"Prof. Seth Alornyo","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"CCB 202","groups":["C","D"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":["A","B"]}],"flex":false},
   {"key":"BCS311","code":"BCS 311","title":"Mobile App Development","lecturer":"Dr. Asare Justice Williams","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"COMP. LAB 1","groups":["A"]}],"flex":false},
   {"key":"BCS311B","code":"BCS 311","title":"Mobile App Development","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"COMP. LAB 1","groups":["C"]},{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"COMP. LAB 1","groups":["B"]},{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"COMP. LAB 1","groups":["D"]}],"flex":false},
   {"key":"BCS309","code":"BCS 309","title":"Research Methods","lecturer":"Dr. Asare Justice Williams","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 202","groups":["C","D"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 202","groups":["A","B"]}],"flex":false},
   {"key":"BCS311C","code":"BCS 311","title":"Contemporary Manager","lecturer":"Dr. Benjamin Kwofie","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":["A","B"]},{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 202","groups":["C","D"]}],"flex":false}
  ],
  "B.Tech Electrical & Electronics Engineering": [
   {"key":"MATH301","code":"MATH 301","title":"Numerical Analysis","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 101","groups":["A"]},{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":["B"]}],"flex":false},
   {"key":"BEEE335","code":"BEEE 335","title":"Power Electronics","lecturer":"Dickson Amakye","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"CCB 101","groups":["A"]},{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"CCB 102","groups":["B"]}],"flex":false},
   {"key":"BEEE323","code":"BEEE 323","title":"Electromagnetic Field Theory","lecturer":"Dickson Amakye","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"CCB 101","groups":["B"]},{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE347","code":"BEEE 347","title":"Engineering Economy and Management","lecturer":"Prof. Anthony Ayakwah","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"CCB 101","groups":["B"]},{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE359","code":"BEEE 359","title":"Power Systems Security","lecturer":"Seth Bedu Rockson","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"CCB 102","groups":["B"]},{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 102","groups":["A"]}],"flex":false},
   {"key":"BEEE311","code":"BEEE 311","title":"Power Transmission and Distribution Mr. Paul Kusi","lecturer":"","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 102","groups":["A"]},{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 102","groups":["B"]}],"flex":false}
  ],
  "B.Tech Energy Systems Engineering": [
   {"key":"RENE355","code":"RENE 355","title":"Thermo-Chemical Biomas Conversion","lecturer":"Mr. Emmanuel Okoh Agyemang","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE361","code":"RENE 361","title":"Biogas Production and Utilization","lecturer":"Prof. Richard Arthur","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE363","code":"RENE 363","title":"Biogas Laboratory","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"AD 204/ENERGY LAB","groups":["A"]}],"flex":false},
   {"key":"RENE351","code":"RENE 351","title":"Hydroelectric Power Systems II","lecturer":"Mr. Maxwell Quaquah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE353","code":"RENE 353","title":"Photovoltaic Technology","lecturer":"Prof. Divine Atsu","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE357","code":"RENE 357","title":"Hydroelectric Power Systems Laboratory","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"AD 204/ENERGY LAB","groups":["A"]}],"flex":false},
   {"key":"RENE365","code":"RENE 365","title":"Thermo-Chemical Biomass Conversion Laboratory","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Tuesday"],"start":"17:00","end":"19:00","venue":"AD 204/ENERGY LAB","groups":["A"]}],"flex":false},
   {"key":"RENE359","code":"RENE 359","title":"Wind Energy Systems I","lecturer":"Mr. Isaac Kwasi Yankey","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"AD 204","groups":["A"]}],"flex":false}
  ],
  "B.Tech Environmental Management Technology": [
   {"key":"ENMT309","code":"ENMT 309","title":"Climate Change","lecturer":"Dr. Yaw O. Mante","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"ENMT311","code":"ENMT 311","title":"Research Methods","lecturer":"Dr. Feizel Aryee","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"ENMT307","code":"ENMT 307","title":"Rural Social and Development","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"AS 205","groups":["A"]}],"flex":false},
   {"key":"ENMT301","code":"ENMT 301","title":"Waste Water Treatment","lecturer":"Dr. Yaw O. Mante","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT313","code":"ENMT 313","title":"Environmental Management Systems","lecturer":"Dr. Frimpomah Baa-Poku","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT303","code":"ENMT 303","title":"Environmental Laboratory","lecturer":"Mr. Emmanuel Addo","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"ENMT305","code":"ENMT 305","title":"Environmental Impact Assessment I","lecturer":"Mr. Stephen Tsike","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"AS 208","groups":["A"]}],"flex":false}
  ],
  "B.Tech Fashion & Textile": [
   {"key":"BFT309","code":"BFT 309","title":"Clothing Management Technology","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Monday"],"start":"15:00","end":"17:00","venue":"SGS LR 1","groups":["A"]},{"days":["Monday"],"start":"17:00","end":"19:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT305","code":"BFT 305","title":"Freehand Cutting","lecturer":"Dr. Dymphna Bakker-Edoh","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS LR 3","groups":["A"]},{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS LR 3","groups":["B"]}],"flex":false},
   {"key":"BFT307","code":"BFT 307","title":"Fabric Manufacture and Structures","lecturer":"Prof. Joseph Osei","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"CCB 001","groups":["A","B"]}],"flex":false},
   {"key":"BFT303","code":"BFT 303","title":"Garment Technology","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS LR 1","groups":["A"]},{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT313","code":"BFT 313","title":"Advance Tailoring Techniques","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS LR 1","groups":["A"]},{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"SGS LR 1","groups":["B"]}],"flex":false},
   {"key":"BFT301","code":"BFT 301","title":"Modelling/Pattern Grading","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Thursday"],"start":"16:00","end":"19:00","venue":"SGS LR 1","groups":["A","B"]}],"flex":false},
   {"key":"BFT311","code":"BFT 311","title":"Introduction to Photoshop","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FBNE COMP. LAB","groups":["A"]},{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FBNE COMP. LAB","groups":["B"]}],"flex":false}
  ],
  "B.Tech Food Technology": [
   {"key":"BFT325","code":"BFT 325","title":"Food Safety","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT335","code":"BFT 335","title":"Principles of Bioprocesss Engineering","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT365","code":"BFT 365","title":"Food Product Development","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT315","code":"BFT 315","title":"Industrial Microbiology","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"STA305","code":"STA 305","title":"Research Methods","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT335B","code":"BFT 335","title":"Food Sensory Evaluation of Food","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"MKT204","code":"MKT 204","title":"Marketing","lecturer":"Dr. George Aboagye Agyeman","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT345","code":"BFT 345","title":"Dairy Product Development","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"BFT345P","code":"BFT 345","title":"Dairy Product Development Practical","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BFT315P","code":"BFT 315","title":"Industrial Microbiology Practical","lecturer":"Mrs. Regina Ofori Asante / Mr. Solomon Anim","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BFT335P","code":"BFT 335","title":"Principles of Bioprocesss Engineering Practical","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Friday"],"start":"11:00","end":"13:00","venue":"Laboratory","groups":[]}],"flex":false},
   {"key":"BFT365P","code":"BFT 365","title":"Food Product Development Practical","lecturer":"Mr. Ryan Kusi Osei-Asibey / Mr. Maxwell Adu","sessions":[{"days":["Friday"],"start":"13:00","end":"15:00","venue":"Laboratory","groups":[]}],"flex":false}
  ],
  "B.Tech Hospitality Management": [
   {"key":"BHT311","code":"BHT 311","title":"Product Development","lecturer":"Mr. Ebenzer Nartey / Barbara Addo-Kesse","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"Hospitality Kitchen","groups":[]},{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BHT303P","code":"BHT 303","title":"Food and Beverage Management Practicals","lecturer":"Ms. Beatrice Afari / Mrs. Grace Selorm Nartey","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"Hospitality Kitchen","groups":[]}],"flex":false},
   {"key":"BHT307","code":"BHT 307","title":"Tourist Psychology","lecturer":"Dr. Emmanuel Gamor","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BHT301","code":"BHT 301","title":"Supply Chain Management and Stock Control","lecturer":"Prof. Isaac Toku Lomotey","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BHT309","code":"BHT 309","title":"Visitor Attraction Magement","lecturer":"Mr. Bright Danquah","sessions":[{"days":["Thursday"],"start":"08:00","end":"11:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BHT303","code":"BHT 303","title":"Food and Beverage Management","lecturer":"Ms. Beatrice Afari / Mrs. Grace Selorm Nartey","sessions":[{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"BHT305","code":"BHT 305","title":"Business Communication","lecturer":"","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"SGS S1","groups":[]}],"flex":false},
   {"key":"LGS307","code":"LGS 307","title":"Hospitality Law","lecturer":"","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS S1","groups":[]}],"flex":false}
  ],
  "B.Tech Integrated Development Planning": [
   {"key":"PLC357","code":"PLC 357","title":"Urban Regeneration and Upgrading Dr. Richard A. Azerigyik","lecturer":"","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC351","code":"PLC 351","title":"Seminar V","lecturer":"Regional Analysis And Design Studio I - Dr. Prince G. Aning-Agyei / Dr. Richard A. Azerigyik","sessions":[{"days":["Tuesday"],"start":"12:00","end":"18:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"PLC355","code":"PLC 355","title":"Agricultural and Industrial Development Planning","lecturer":"Dr. Clement Mintah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC361","code":"PLC 361","title":"Research Methodology","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC357B","code":"PLC 357","title":"Sector Planning (Health and Education)","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC353","code":"PLC 353","title":"Building Drawing I","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FBNE Drawing Room","groups":[]}],"flex":false}
  ],
  "B.Tech Marketing": [
   {"key":"BTM305","code":"BTM 305","title":"Social Marketing","lecturer":"Mr. Joy Manteaw","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM311","code":"BTM 311","title":"Operation Management","lecturer":"Dr. Anne Renner","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM301","code":"BTM 301","title":"Ethics , Governance and Leadership","lecturer":"Prof. Edward Markwei Martey","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM307","code":"BTM 307","title":"Innovation and New Product Development","lecturer":"Dr. Bernice Gligah","sessions":[{"days":["Thursday"],"start":"13:00","end":"16:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM303","code":"BTM 303","title":"Service Marketing","lecturer":"Dr. Samuel K. Ayittah","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":[]}],"flex":false},
   {"key":"BTM313P","code":"BTM 313","title":"Practical Entrepreneurial Seminar","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Friday"],"start":"09:00","end":"12:00","venue":"FE 227/228","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Plant)": [
   {"key":"MCE371","code":"MCE 371","title":"Instrumentation and Control I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE381","code":"MCE 381","title":"Design of Turbo Machinery","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE391","code":"MCE 391","title":"Refrigeration and Airconditioning I","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE367","code":"MCE 367","title":"Production Planning & Control","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE375","code":"MCE 375","title":"Machine Fault Diagnosis","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE387","code":"MCE 387","title":"Jig and Tools Design I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE365","code":"MCE 365","title":"Nonconventional","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"EEE353","code":"EEE 353","title":"Electronic Engineering","lecturer":"Mr. Emmanuel Asare","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"SMS365","code":"SMS 365","title":"Management and Organisation I","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"STA367","code":"STA 367","title":"Research Methodology","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"SGS F1","groups":[]}],"flex":false}
  ],
  "B.Tech Mechanical Engineering (Production)": [
   {"key":"MCE371","code":"MCE 371","title":"Instrumentation and Control I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE381","code":"MCE 381","title":"Design of Turbo Machinery","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE391","code":"MCE 391","title":"Refrigeration and Airconditioning I","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE367","code":"MCE 367","title":"Production Planning & Control","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE375","code":"MCE 375","title":"Machine Fault Diagnosis","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE387","code":"MCE 387","title":"Jig and Tools Design I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE365","code":"MCE 365","title":"Nonconventional","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"EEE353","code":"EEE 353","title":"Electronic Engineering","lecturer":"Mr. Emmanuel Asare","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"SMS365","code":"SMS 365","title":"Management and Organisation I","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"STA367","code":"STA 367","title":"Research Methodology","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"SGS F1","groups":[]}],"flex":false}
  ],
  "B.Tech Mechatronics": [
   {"key":"MTR357","code":"MTR 357","title":"Control Systems I","lecturer":"Obed Doku","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR351","code":"MTR 351","title":"Digital Signal & Image Processing","lecturer":"Obed Doku","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"MTR355","code":"MTR 355","title":"Heat Transfer","lecturer":"Mr. Derrick Attoh Tettey","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR359","code":"MTR 359","title":"Mathematical Simulation","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR353","code":"MTR 353","title":"Machine Elements Design","lecturer":"Mr. Bebeto Nii Sampa Sampah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR361","code":"MTR 361","title":"Mechatronic Actuators","lecturer":"Richard Mensah","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"Mechatronics Lab","groups":["A"]}],"flex":false}
  ],
  "B.Tech Medical Laboratory Technology": [
   {"key":"MLS319","code":"MLS 319","title":"General Pathology","lecturer":"Mr. Daniel Kobina Okwan","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A"]},{"days":["Monday"],"start":"12:00","end":"14:00","venue":"CCB 002","groups":["B"]}],"flex":false},
   {"key":"MLS309","code":"MLS 309","title":"Microbiology V (Parasitology)","lecturer":"Mr. Kwame Adomako Kwabia / Mr. Aaron Siaw Kwakye","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"FBMS Theatre","groups":["A"]},{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"CCB 301","groups":["B"]}],"flex":false},
   {"key":"MLSMICROBIAFE1","code":"","title":"MLS Microbiology IV","lecturer":"Mr. Seth Tenkorang Boateng","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"MLS301","code":"MLS 301","title":"Haematology III","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"CCB 002","groups":["B"]},{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"MLS313","code":"MLS 313","title":"Chemical Pathology II","lecturer":"Dr. Samuel Ametepe","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":["A"]},{"days":["Wednesday"],"start":"14:00","end":"16:00","venue":"CCB 301","groups":["B"]}],"flex":false},
   {"key":"MLS317","code":"MLS 317","title":"Histopathology","lecturer":"Hubert Maxwell Antwi","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]},{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 301","groups":["B"]}],"flex":false},
   {"key":"MLS321","code":"MLS 321","title":"Entrepreneurship","lecturer":"Dr. Mumuni Ishawu","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"FBMS Theatre","groups":["B"]},{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"MLS303P","code":"MLS 303","title":"Haematology Practical III","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Wednesday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]},{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"","groups":["B"]}],"flex":true},
   {"key":"MLS307P","code":"MLS 307","title":"Microbiology IV Practical","lecturer":"Seth Tenkorang Boateng","sessions":[{"days":["Wednesday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]},{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"","groups":["B"]}],"flex":true},
   {"key":"MLS311P","code":"MLS 311","title":"Microbiology V Practical (Parasitology II)","lecturer":"Mr. Kwame Adomako Kwabia","sessions":[{"days":["Wednesday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]},{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"","groups":["B"]}],"flex":true},
   {"key":"MLS315P","code":"MLS 315","title":"Chemical Pathology II Practical","lecturer":"Dr. Samuel Ametepe","sessions":[{"days":["Wednesday"],"start":"06:00","end":"20:00","venue":"Lab / Field","groups":["A"]},{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"Lab / Field","groups":["B"]}],"flex":false},
   {"key":"MLS305","code":"MLS 305","title":"Microbiology IV","lecturer":"Mr. Seth Tenkorang Boateng","sessions":[{"days":["Wednesday"],"start":"08:00","end":"10:00","venue":"CCB 301","groups":["B"]}],"flex":false}
  ],
  "B.Tech Procurement & Supply Science": [
   {"key":"BPS311","code":"BPS 311","title":"Marketing","lecturer":"Godfred O. Bempah","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS305","code":"BPS 305","title":"Global Logistics Management","lecturer":"Dr. Agyekum Emmanuel","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"BPS313","code":"BPS 313","title":"Health and Safety in Business Environment","lecturer":"Dr. Dennis Amoako","sessions":[{"days":["Thursday"],"start":"10:00","end":"13:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"BPS301","code":"BPS 301","title":"Smart SC Management 4.0","lecturer":"Dr. J.y Osei-Owusu","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"BPS307","code":"BPS 307","title":"Supply Chain Management","lecturer":"Prof. Isaac Toku Lomotey","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"BPS303","code":"BPS 303","title":"Enterprise Resource Planning","lecturer":"Dr. Williams Mills Abbey","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 102","groups":[]}],"flex":false}
  ],
  "B.Tech Secretaryship & Management Studies": [
   {"key":"BSM311","code":"BSM 311","title":"Human Relation","lecturer":"Dr. Isaac Asare Bediako","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM313","code":"BSM 313","title":"Business Ethics","lecturer":"Mr. Bernard Baba Ambotumah","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BMS305","code":"BMS 305","title":"Corporate Secretarial Practice","lecturer":"Mr. Isaac Kpabi","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM301","code":"BSM 301","title":"Human Resource Management","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM309","code":"BSM 309","title":"Research Methods","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM303","code":"BSM 303","title":"Entrepreneurship and Small Business Management","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AD 203","groups":[]}],"flex":false},
   {"key":"BSM307","code":"BSM 307","title":"Management Information Systems","lecturer":"Mr. Samuel Tawiah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"AD 203","groups":[]}],"flex":false}
  ],
  "B.Tech Statistics": [
   {"key":"BSTA311","code":"BSTA 311","title":"Statistical Quality Control","lecturer":"Prof. Enock Minta Ampaw","sessions":[{"days":["Monday","Wednesday"],"start":"10:00","end":"12:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA310","code":"BSTA 310","title":"Multivariate Methods I","lecturer":"Prof. G.K. Abledu","sessions":[{"days":["Monday","Wednesday"],"start":"12:00","end":"14:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA317","code":"BSTA 317","title":"Financial Mathematics II","lecturer":"Mr. Reuben Semevoh","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"AS 208","groups":["A"]},{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"","groups":["A"]}],"flex":false},
   {"key":"BSTA313","code":"BSTA 313","title":"Operation Research I","lecturer":"Dr. Albert Adu-Sackey","sessions":[{"days":["Thursday","Friday"],"start":"10:00","end":"12:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"BSTA315","code":"BSTA 315","title":"Design and Analysis of Experiment I","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Thursday","Friday"],"start":"12:00","end":"14:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"ETP319","code":"ETP 319","title":"Entrepreneurship T","lecturer":"Nelson Owusu Boadi","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AS 208","groups":["A"]}],"flex":false}
  ],
  "B.Tech Telecommunication Engineering": [
   {"key":"BTEL353","code":"BTEL 353","title":"Signals & Systems","lecturer":"Daniel Owusu-Donkor","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BTEL357","code":"BTEL 357","title":"Satellite Communication","lecturer":"Lord Tetteh Anertei","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"AS 107","groups":["A"]}],"flex":false},
   {"key":"BTEL351","code":"BTEL 351","title":"Artificial Intelligence","lecturer":"Dr. Mutapha Adamu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"MATH351","code":"MATH 351","title":"Numerical Analysis","lecturer":"Dr. Agbodah Kobina","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"BTEL355","code":"BTEL 355","title":"Entrepreneurship","lecturer":"Mgt Stud. Dept.","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"BTEL367P","code":"BTEL 367","title":"Practical Module V","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"Mechatronics Lab","groups":["A"]}],"flex":false},
   {"key":"BTEL363","code":"BTEL 363","title":"Information Theory & Coding","lecturer":"Lord Tetteh Anertei","sessions":[{"days":["Friday"],"start":"13:00","end":"16:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false}
  ],
  "B.Tech Welding & Fabrication": [
   {"key":"WFE331","code":"WFE 331","title":"Metal Fabrication","lecturer":"Dr. Edward Ampaw / Mr. Alexander Osei","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE391","code":"WFE 391","title":"Gas Tungsten Arc Welding","lecturer":"Ms. Gladys Perpetual Awudi","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE373","code":"WFE 373","title":"Gas Metal Arc Wellding (Gmaw)/Flux-Cored Arc Welding (F-Caw) II","lecturer":"Ms. Gladys Perpetual Awudi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"WFE321","code":"WFE 321","title":"Welding & Fabrication Laboratory II","lecturer":"Dr. Edward Ampaw / Mr. Alexander Osei","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"Mech. Lab","groups":[]}],"flex":false},
   {"key":"WFE311","code":"WFE 311","title":"CAD for Welding & Fabricatioon Design","lecturer":"Mr. Ibrahim Ajani","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"WFE361","code":"WFE 361","title":"Shielded Metal Arc Welding II","lecturer":"Ms. Gladys Perpetual Awudi","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"STA325","code":"STA 325","title":"Research Methodology","lecturer":"Dr. Emmanuel Agyenim -Boateng","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"SGS F1","groups":[]}],"flex":false}
  ],
  "BSc Public Administration": [
   {"key":"BPA301","code":"BPA 301","title":"Public Sector Human Resource Management","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"BPA303","code":"BPA 303","title":"Project Management","lecturer":"Dr. Isaac Asare Bediako","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"BPA307","code":"BPA 307","title":"Chieftancy and Development","lecturer":"Dr. Kwame Okyere Andoh","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"BPA311","code":"BPA 311","title":"Public Administration in Ghana","lecturer":"Dr. Elizabeth Addy","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"BPA309","code":"BPA 309","title":"Public Setting of Administration in Ghana","lecturer":"Mr. Jude T. Adjoe","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"BPA305","code":"BPA 305","title":"Ethics in Administration","lecturer":"Mr. Bernard Baba Ambotumah","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"BM 210","groups":[]}],"flex":false}
  ],
  "Graphic Design": [
   {"key":"BGD307","code":"BGD 307","title":"Advertising and Public Relation","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD315","code":"BGD 315","title":"Research Methods II","lecturer":"Mr. Juctice Koranteng","sessions":[{"days":["Monday"],"start":"08:00","end":"10:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD313","code":"BGD 313","title":"Digital Video Production and Editing","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD301","code":"BGD 301","title":"Production and Management Process","lecturer":"Juctice Koranteng","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD305","code":"BGD 305","title":"Motion Graphics","lecturer":"Mr. Robert Bunkangsang Buchag","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 002","groups":["A"]}],"flex":false},
   {"key":"BGD311","code":"BGD 311","title":"Packaging Design","lecturer":"Mr. Samuel Osei Sarpong","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD309","code":"BGD 309","title":"Publication Design for Print and Digital Media","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"CCB 001","groups":["A"]}],"flex":false},
   {"key":"BGD303","code":"BGD 303","title":"Book Production Process","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 001","groups":["A"]}],"flex":false}
  ],
  "HND Accountancy": [
   {"key":"ACCT303","code":"ACCT 303","title":"Financial Management I","lecturer":"Dr. Eic Kofi Boadi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT307","code":"ACCT 307","title":"Management Accounting","lecturer":"Mr. Mawutorwu Doe","sessions":[{"days":["Tuesday"],"start":"11:00","end":"14:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT301","code":"ACCT 301","title":"Financial Accounting III","lecturer":"Mr. Eugene Osei Bonso","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT311","code":"ACCT 311","title":"Taxation","lecturer":"Dr. Felix Owusu Gyebi","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"ACCT305","code":"ACCT 305","title":"Auditing and Internal Review","lecturer":"Mr. Maxwell Owusu","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"BM 203","groups":["A","B"]}],"flex":false}
  ],
  "HND Automotive Engineering": [
   {"key":"AME301","code":"AME 301","title":"Transmission Line Diagnosis","lecturer":"Mr. Felix Amoasi","sessions":[{"days":["Monday"],"start":"06:00","end":"11:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"MCE331","code":"MCE 331","title":"Mechanics of Machines","lecturer":"Mr. Samuel Opare","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"ETP301","code":"ETP 301 / ESE 303 / ETP 335","title":"Entrepreneurship","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"AME305","code":"AME 305","title":"ICT and Computer Applications II","lecturer":"Dr. Gabriel Kofi Osei","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"AME303","code":"AME 303","title":"Reception Management","lecturer":"Rev. George Bright Gyamfi","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"LAN315","code":"LAN 315","title":"Law of Business & Carriage I","lecturer":"Mrs. Dorothy Mamphey-Otibo","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"FE 227/228","groups":["A"]}],"flex":false}
  ],
  "HND Biomedical Engineering": [
   {"key":"BME301","code":"BME 301","title":"Applied Medical Instrumentation II","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Monday"],"start":"07:00","end":"10:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME317","code":"BME 317","title":"Health Care Ethics and Laws","lecturer":"Ms. Mavis Adamki","sessions":[{"days":["Monday"],"start":"16:00","end":"18:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"ENTREPRENE87FA","code":"","title":"Entrepreneurship","lecturer":"","sessions":[{"days":["Tuesday"],"start":"09:00","end":"11:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME303","code":"BME 303","title":"Medical Imaging LAB","lecturer":"Mr. Ansah Ebenezer Kwame","sessions":[{"days":["Tuesday"],"start":"12:30","end":"14:30","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"BME301B","code":"BME 301","title":"Image Processing","lecturer":"Mr. Isaac Arhin","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME309","code":"BME 309","title":"Technical Report Wrting","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME311","code":"BME 311","title":"Design and Development of Medical Device","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"CLINICALROF565","code":"","title":"Clinical Rotation","lecturer":"","sessions":[{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]}],"flex":true},
   {"key":"BME305","code":"BME 305","title":"Hospital Equipment Management","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 201","groups":["A"]}],"flex":false},
   {"key":"BME307","code":"BME 307","title":"Introduction to Rehabilitation Engineering","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"AS 201","groups":["A"]}],"flex":false}
  ],
  "HND Building Technology": [
   {"key":"BUT305","code":"BUT 305","title":"Theory and Design of Structures II","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BUT309","code":"BUT 309","title":"Construction Technology V","lecturer":"Mr. Samuel Osae","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BUILDINGLAB458","code":"","title":"Building Law I","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Tuesday"],"start":"11:00","end":"13:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BUT307","code":"BUT 307","title":"Measurement of Construction Works III","lecturer":"Dr. John Cobbina","sessions":[{"days":["Tuesday"],"start":"13:00","end":"15:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BUT303","code":"BUT 303","title":"Building Management","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS S1","groups":["A"]}],"flex":false},
   {"key":"BUT315","code":"BUT 315","title":"Computer Application","lecturer":"Ms. Josephine Peace Enniful","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"BUT317","code":"BUT 317","title":"Technical Report Writing","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"SGS S1","groups":["A"]}],"flex":false}
  ],
  "HND Civil Engineering": [
   {"key":"ETP301","code":"ETP 301 / ESE 303 / ETP 335","title":"Entrepreneurship","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":["A"]}],"flex":false},
   {"key":"CVE307","code":"CVE 307","title":"Environmental Quality Engineering II","lecturer":"Mr. Samuel Yaw Asante","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE305","code":"CVE 305","title":"Measurement of Civil Engineering Works II","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE303","code":"CVE 303","title":"Highway Engineering II","lecturer":"Mr. Kwame A.O. Agyekum","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE301","code":"CVE 301","title":"Structural Design II","lecturer":"Mr. Michael Okine","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"CVE311","code":"CVE 311","title":"Project Phase I","lecturer":"Eric Sackey","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"FE 223/224","groups":["A"]}],"flex":false}
  ],
  "HND Computer Science": [
   {"key":"CSD309","code":"CSD 309","title":"Research Methods","lecturer":"Dr. Asare Justice Williams","sessions":[{"days":["Monday"],"start":"13:00","end":"15:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD305","code":"CSD 305","title":"Software Engineering","lecturer":"Ms. Sefakor Awuramaa Adabunu","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD313","code":"CSD 313","title":"Introduction to Artificial Intelligence","lecturer":"Dr. Bright Anibrika","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD201","code":"CSD 201","title":"Data Communication and Networking","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"SGS T2","groups":["A","B"]}],"flex":false},
   {"key":"CSD311","code":"CSD 311","title":"Mobile App Development","lecturer":"Mr. Bright Dentey","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"COMP. LAB 1","groups":["A","B"]}],"flex":false},
   {"key":"CSD303","code":"CSD 303","title":"Database Concept and Technologies","lecturer":"Prof. Seth Okyere Dankwa","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"SGS F4","groups":["A","B"]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Comp. Op Sys.)": [
   {"key":"EEE345","code":"EEE 345","title":"Electrical Engineering Practice","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE337","code":"EEE 337","title":"Electrical Maintenance","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE301","code":"EEE 301","title":"Microcomputers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE343","code":"EEE 343","title":"Electrical Eng. LAB VII (Power Electronics I LAB","lecturer":"Fabian Baah","sessions":[{"days":["Thursday"],"start":"14:00","end":"17:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE331","code":"EEE 331","title":"Power Electronics I","lecturer":"Dickson Amakye","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"EEE327","code":"EEE 327","title":"Computer Applications","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE323","code":"EEE 323","title":"Computer Operating Systems","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Friday"],"start":"10:00","end":"13:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Control Systems)": [
   {"key":"EEE343","code":"EEE 343","title":"Electrical Eng. LAB VII ( Conrol System II LAB)","lecturer":"Felix Baah Sey","sessions":[{"days":["Tuesday"],"start":"16:00","end":"19:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE345","code":"EEE 345","title":"Electrical Engineering Practice","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE337","code":"EEE 337","title":"Electrical Maintenance","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE301","code":"EEE 301","title":"Microcomputers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE321","code":"EEE 321","title":"Control Systems II","lecturer":"Obed Doku","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"EEE331","code":"EEE 331","title":"Power Electronics I","lecturer":"Dickson Amakye","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"EEE327","code":"EEE 327","title":"Computer Applications","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Medical Equipment)": [
   {"key":"EEE345","code":"EEE 345","title":"Electrical Engineering Practice","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE337","code":"EEE 337","title":"Electrical Maintenance","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE301","code":"EEE 301","title":"Microcomputers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE345B","code":"EEE 345","title":"Medical Equipment Technology","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"Amatrol Lab","groups":[]}],"flex":false},
   {"key":"EEE343","code":"EEE 343","title":"Electrical Eng. LAB VII (Medical Equipment Technology I LAB","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Thursday"],"start":"13:00","end":"16:00","venue":"Amatrol Lab","groups":[]}],"flex":false},
   {"key":"EEE331","code":"EEE 331","title":"Power Electronics I","lecturer":"Dickson Amakye","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"EEE327","code":"EEE 327","title":"Computer Applications","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Power Systems)": [
   {"key":"EEE343","code":"EEE 343","title":"Electrical Eng. LAB VII ( Power Systems III)","lecturer":"Randy Adjorlolo / Solomon Nyarko","sessions":[{"days":["Tuesday"],"start":"13:00","end":"16:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE345","code":"EEE 345","title":"Electrical Engineering Practice","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE337","code":"EEE 337","title":"Electrical Maintenance","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE301","code":"EEE 301","title":"Microcomputers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE331","code":"EEE 331","title":"Power Electronics I","lecturer":"Dickson Amakye","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"EEE327","code":"EEE 327","title":"Computer Applications","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false},
   {"key":"EEE341","code":"EEE 341","title":"Power Systems III","lecturer":"Randy Adjorlolo","sessions":[{"days":["Friday"],"start":"14:00","end":"17:00","venue":"SGS F3","groups":[]}],"flex":false}
  ],
  "HND Electrical / Electronic Engineering (Telecommunications)": [
   {"key":"EEE343","code":"EEE 343","title":"Electrical Eng. LAB VII ( Telecom III LAB)","lecturer":"Evans Boampong Nyarko","sessions":[{"days":["Tuesday"],"start":"10:00","end":"13:00","venue":"ELECT. ENG. LAB","groups":[]}],"flex":false},
   {"key":"EEE345","code":"EEE 345","title":"Electrical Engineering Practice","lecturer":"Mr. Samuel Gyapong","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE337","code":"EEE 337","title":"Electrical Maintenance","lecturer":"Mr. Gabriel Tetteh Kwao","sessions":[{"days":["Wednesday"],"start":"12:00","end":"14:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE301","code":"EEE 301","title":"Microcomputers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Wednesday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"EEE311","code":"EEE 311","title":"Telecommunication III","lecturer":"Emmanuel Asare","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"AS 103","groups":[]}],"flex":false},
   {"key":"EEE331","code":"EEE 331","title":"Power Electronics I","lecturer":"Dickson Amakye","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"CCB 102","groups":[]}],"flex":false},
   {"key":"EEE327","code":"EEE 327","title":"Computer Applications","lecturer":"Solomon Nyarko","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FOE COMP. LAB","groups":[]}],"flex":false}
  ],
  "HND Energy Systems Engineering": [
   {"key":"ETP151","code":"ETP 151","title":"Entrepreneurship and Small Business Management","lecturer":"","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"ESE311","code":"ESE 311","title":"Liquid Biofuels Technology II ( Biodiesel Production) Emmanuel Okoh Agyemang","lecturer":"","sessions":[{"days":["Monday"],"start":"12:00","end":"14:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"ESE317","code":"ESE 317","title":"Energy Systems Laboratory IV","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Monday"],"start":"14:00","end":"16:00","venue":"BM 110/ENERGY LAB","groups":["A"]}],"flex":false},
   {"key":"ESE307","code":"ESE 307","title":"Energy and the Environment","lecturer":"Prof. Divine Atsu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"ESE303","code":"ESE 303","title":"Introduction to Energy Economics","lecturer":"Mr. Isaac Kwasi Yankey","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"BM 110","groups":["A"]}],"flex":false},
   {"key":"LAN315","code":"LAN 315","title":"Law of Business & Carriage","lecturer":"Mrs. Dorothy Mamphey-Otibo","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FE 225/226","groups":["A"]}],"flex":false}
  ],
  "HND Environmental Management Technology": [
   {"key":"EMT359","code":"EMT 359","title":"Geology","lecturer":"Mr. Emmanuel Addo","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT357","code":"EMT 357","title":"Enviromental Management","lecturer":"Dr. Frimpomah Baa-Poku","sessions":[{"days":["Thursday"],"start":"11:00","end":"14:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT355","code":"EMT 355","title":"Waste Management II","lecturer":"Dr. Yaw O. Mante","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT363","code":"EMT 363","title":"Remote Sensing","lecturer":"Mr. Ishmeal Bekoe / Mr. Hubert Adika","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT351","code":"EMT 351","title":"Environmental Quality Management II","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 206","groups":["A"]}],"flex":false},
   {"key":"EMT353","code":"EMT 353","title":"Wildlife and Protected Area Management","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"AS 206","groups":["A"]}],"flex":false}
  ],
  "HND Fashion & Textile": [
   {"key":"FDT301","code":"FDT 301","title":"Modelling/ Grading","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Tuesday"],"start":"15:00","end":"18:00","venue":"SGS LR 3","groups":["A","B"]}],"flex":false},
   {"key":"FDT305","code":"FDT 305","title":"Basic Millinery and Accessories","lecturer":"Ms. Matilda Opoku","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"SGS LR 3","groups":["A","B"]}],"flex":false},
   {"key":"FDT307","code":"FDT 307","title":"Advance Tailoring","lecturer":"Mr. Bismark Kwadwo Menetey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"08:00","venue":"SGS LR 2","groups":["A","B"]}],"flex":false},
   {"key":"FDT303","code":"FDT 303","title":"Advance Garment Technology","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Wednesday"],"start":"15:00","end":"18:00","venue":"SGS LR 2","groups":["A","B"]}],"flex":false},
   {"key":"FDT309","code":"FDT 309","title":"Creative Design and Working Drawing","lecturer":"Mr. Tijani Ahmed","sessions":[{"days":["Thursday"],"start":"08:00","end":"10:00","venue":"SGS LR 3","groups":["A","B"]}],"flex":false},
   {"key":"FDT313","code":"FDT 313","title":"Textiles Project","lecturer":"Prof. Joseph Osei","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"SGS F2","groups":["A","B"]}],"flex":false}
  ],
  "HND Food Technology": [
   {"key":"FTP355","code":"FTP 355","title":"Food Process Engineering II","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"FTP305","code":"FTP 305","title":"Food Quality Assurance","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"FTP345","code":"FTP 345","title":"Cuurent Trends in Food Science and Technology Dr. Vida Opoku Edusei /Mr. Maxwell Adu","lecturer":"","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"FTP325","code":"FTP 325","title":"Food Sensory Evaluation of Food","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"FTP375","code":"FTP 375","title":"Food Packaging","lecturer":"Dr. Yaw Gyau Akyereko / Mr. Solomon Anim","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS F5","groups":[]}],"flex":false},
   {"key":"MKT204","code":"MKT 204","title":"Marketing","lecturer":"","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"FTP325P","code":"FTP 325","title":"Food Sensory Evaluation of Food Practicals","lecturer":"Ms. Dhailly Araba Arkorful / Mr. Maxwell Adu","sessions":[{"days":["Friday"],"start":"15:00","end":"17:00","venue":"Laboratory","groups":[]}],"flex":false}
  ],
  "HND Hospitality Management": [
   {"key":"HCM345","code":"HCM 345","title":"Accommodation Management","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"BHT307","code":"BHT 307","title":"Tourist Psychology","lecturer":"Dr. Emmanuel Gamor","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM315","code":"HCM 315","title":"Food Production Management I","lecturer":"Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM375","code":"HCM 375","title":"Bar Operation Management I","lecturer":"Mr. Ebenezer Nartey / Ms. Juliana Asante","sessions":[{"days":["Tuesday"],"start":"10:00","end":"12:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM345P","code":"HCM 345","title":"Accommodation Management Practical","lecturer":"Dr. Gladys Apreh Siaw / Ms. Evelyn Acheampong","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"KTU Guest House / Field","groups":["A","B"]}],"flex":false},
   {"key":"ETP305","code":"ETP 305","title":"Entrepreneurship","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM325","code":"HCM 325","title":"Food and Beverage Management I","lecturer":"Ms. Beatrice Afari / Mrs. Dorothy Livingstone","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM375P","code":"HCM 375","title":"Bar Operation Management I Practicals","lecturer":"Mr. Ebenezer Nartey / Ms. Juliana Asante","sessions":[{"days":["Wednesday"],"start":"13:00","end":"16:00","venue":"Hospitality Kitchen / Restaurant / Field","groups":["A","B"]}],"flex":false},
   {"key":"SCN355","code":"SCN 355","title":"Engineering and Mainatenance","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Wednesday"],"start":"17:00","end":"19:00","venue":"SGS F4","groups":["A","B"]}],"flex":false},
   {"key":"HCM325B","code":"HCM 325","title":"Food and Beverage Management I","lecturer":"Ms. Beatrice Afari / Mrs. Dorothy Livingstone ,hcm315 Food Production Management I - Mrs. Lucy Eyram Agbenyeke / Ms. Juliana Asante","sessions":[{"days":["Thursday"],"start":"06:00","end":"20:00","venue":"Hospitality Kitchen","groups":["A","B"]}],"flex":false}
  ],
  "HND Marketing": [
   {"key":"MKT311","code":"MKT 311","title":"International Marketing","lecturer":"Mr. Richard Amoasi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT301","code":"MKT 301","title":"Marketing Planning and Control I","lecturer":"Dr. Dennis Owusu Amofah","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT403","code":"MKT 403","title":"Integrated Marketing Communication","lecturer":"Dr. Anne Renner","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT311B","code":"MKT 311","title":"Selling and Sales Management","lecturer":"Mr. Richard Amoasi","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT303","code":"MKT 303","title":"Strategic Marketing Management","lecturer":"Dr. Samuel K. Ayittah","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"MKT307","code":"MKT 307","title":"Project Management","lecturer":"Mr. Isaac Tornyi","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"BM 205","groups":["A","B"]}],"flex":false}
  ],
  "HND Mechanical Engineering (Plant)": [
   {"key":"MCE345","code":"MCE 345","title":"Mechanics of Fluids III","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"ETP301","code":"ETP 301 / ESE 303 / ETP 335","title":"Entrepreneurship","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"SMS306","code":"SMS 306","title":"Management and Organisation","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"MCE335","code":"MCE 335","title":"Refrigeration and Airconditioning I","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"MCE371","code":"MCE 371","title":"Instrumentation and Control I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 103","groups":[]}],"flex":false},
   {"key":"MCE375","code":"MCE 375","title":"Plant Maintenance & Work Services III","lecturer":"Dr. Fehrs Adu-Gyamfi","sessions":[{"days":["Friday"],"start":"08:00","end":"11:00","venue":"AS 105","groups":[]}],"flex":false}
  ],
  "HND Mechanical Engineering (Production)": [
   {"key":"MCE345","code":"MCE 345","title":"Mechanics of Fluids III","lecturer":"Prof. Frank Agyen Dwomoh","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"MCE365","code":"MCE 365","title":"Manufacturing Technology III","lecturer":"Mr. Wilson Kallai","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"MCE315","code":"MCE 315","title":"Jig and Tools Design","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 105","groups":[]}],"flex":false},
   {"key":"ETP301","code":"ETP 301 / ESE 303 / ETP 335","title":"Entrepreneurship","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 202","groups":[]}],"flex":false},
   {"key":"SMS306","code":"SMS 306","title":"Management and Organisation","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Tuesday"],"start":"16:00","end":"18:00","venue":"AS 107","groups":[]}],"flex":false},
   {"key":"MCE371","code":"MCE 371","title":"Instrumentation and Control I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"AS 103","groups":[]}],"flex":false},
   {"key":"MCE391","code":"MCE 391","title":"Quality Control I","lecturer":"Mr. Godwin Kwasi Amanor","sessions":[{"days":["Thursday"],"start":"18:00","end":"20:00","venue":"AS 103","groups":[]}],"flex":false},
   {"key":"MCE367","code":"MCE 367","title":"Production Planning & Control","lecturer":"Dr. Randy Amuaku","sessions":[{"days":["Friday"],"start":"13:00","end":"16:00","venue":"AS 105","groups":[]}],"flex":false}
  ],
  "HND Networking & Management": [
   {"key":"CSD317","code":"CSD 317","title":"Wireless Network Communication","lecturer":"Prof. Martin Offei Otu","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"CCB 302","groups":["A","B","C"]},{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"CCB 302","groups":["D","E","F"]}],"flex":false},
   {"key":"CSD307","code":"CSD 307","title":"IT Project Management","lecturer":"Dr. Benjamin Kwofie","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"CCB 302","groups":["D","E","F"]},{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"CCB 302","groups":["A","B","C"]}],"flex":false},
   {"key":"CSD319","code":"CSD 319","title":"Switching and Routing II","lecturer":"Dr. Francis Botchey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"CCB 302","groups":["A","B","C"]},{"days":["Friday"],"start":"15:00","end":"18:00","venue":"CCB 302","groups":["D","E","F"]}],"flex":false},
   {"key":"CSD313","code":"CSD 313","title":"Introduction to Artificial Intelligence","lecturer":"Dr. Bright Anibrika","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"CCB 302","groups":["D","E","F"]},{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"CCB 302","groups":["A","B","C"]}],"flex":false},
   {"key":"CSD315","code":"CSD 315","title":"Data Analytics and Network Monitoring","lecturer":"Dr. Bright Anibrika","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"CCB 302","groups":["D","E","F"]},{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 302","groups":["A","B","C"]}],"flex":false},
   {"key":"CSD309","code":"CSD 309","title":"Research Methods","lecturer":"Dr. Asare Justice Williams","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"CCB 302","groups":["A","B","C"]},{"days":["Friday"],"start":"09:00","end":"12:00","venue":"CCB 302","groups":["D","E","F"]}],"flex":false},
   {"key":"CSD321","code":"CSD 321","title":"Cloud Computer 7 Virtualization","lecturer":"Prof. Patricia Ghann","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"CCB 302","groups":["D","E","F"]},{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 302","groups":["A","B","C"]}],"flex":false}
  ],
  "HND Postharvest Technology": [
   {"key":"PHT303","code":"PHT 303","title":"Grain Quality","lecturer":"Mr. William Odoom / Mr. Solomon Anim","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"PHT301","code":"PHT 301","title":"Extention Methods","lecturer":"Mr. Francis Obeng / ","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"PHT305","code":"PHT 305","title":"Marketing of Agriculture Produces","lecturer":"Dr. Joseph Frempong","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"BM 205","groups":[]}],"flex":false},
   {"key":"PHT309","code":"PHT 309","title":"Agrifood Supply Management","lecturer":"Elvis Ganyo","sessions":[{"days":["Thursday"],"start":"17:00","end":"19:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"PHT307","code":"PHT 307","title":"Environmental Issues in Postharvest","lecturer":"Mr. Francis Obeng","sessions":[{"days":["Friday"],"start":"08:00","end":"10:00","venue":"BM 108","groups":[]}],"flex":false},
   {"key":"PHT311","code":"PHT 311","title":"Cold Chain Management","lecturer":"Mr. Isaac Yankey","sessions":[{"days":["Friday"],"start":"10:00","end":"12:00","venue":"BM 108","groups":[]}],"flex":false}
  ],
  "HND Purchasing & Supply Science": [
   {"key":"PUS301","code":"PUS 301","title":"Strategic Supply Chain Management I","lecturer":"Dr. Mumuni Ishawu","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS F2","groups":["A","B"]}],"flex":false},
   {"key":"ETP313","code":"ETP 313","title":"Entrepreneurship and Small Business Managemnt I","lecturer":"Dr. Ricky Okine","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"SGS F2","groups":["A","B"]}],"flex":false},
   {"key":"PUS303","code":"PUS 303","title":"International Business Management I","lecturer":"Dr. Thomas Akrofi","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS F3","groups":["A","B"]}],"flex":false},
   {"key":"PUS305","code":"PUS 305","title":"Organisational Behaviour I","lecturer":"Dr. Benjamin Bugri","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS F3","groups":["A","B"]}],"flex":false},
   {"key":"PUS313","code":"PUS 313","title":"Managing Procurement Performance","lecturer":"Dr. Williams Mills Abbey","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS F3","groups":["A","B"]}],"flex":false},
   {"key":"PUS309","code":"PUS 309","title":"Procurement in Action","lecturer":"Dr. Benjamin Bugri","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS F3","groups":["A","B"]}],"flex":false},
   {"key":"PUS307","code":"PUS 307","title":"Marketing","lecturer":"Mr. Isaac Tornyi","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"SGS F4","groups":["A","B"]}],"flex":false}
  ],
  "HND Secretaryship & Management Studies": [
   {"key":"SMS312","code":"SMS 312","title":"Secretarial Practice","lecturer":"Mr. Micheal Acheampong","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false},
   {"key":"SMS311","code":"SMS 311","title":"Organisational Behaviour","lecturer":"Dr. D.A. Agyemfour Sarpong","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"BM 203","groups":["A","B"]}],"flex":false},
   {"key":"SMS313P","code":"SMS 313","title":"Practical Office Training","lecturer":"Dr. Regina Bekoe","sessions":[{"days":["Wednesday"],"start":"08:00","end":"12:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false},
   {"key":"SMS314","code":"SMS 314","title":"Human Resources Management","lecturer":"Ms. Vivian Louise Akpalu","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 205","groups":["A","B"]}],"flex":false},
   {"key":"SMS317","code":"SMS 317","title":"Management Information","lecturer":"Ms. Sefakor Awuramaa Adabunu","sessions":[{"days":["Thursday"],"start":"09:00","end":"11:00","venue":"BM 201 (SMS COMP. LAB)","groups":["A","B"]}],"flex":false},
   {"key":"SMS316","code":"SMS 316","title":"Company and Partnership Law","lecturer":"Kwabena Amankwah","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"BM 210","groups":["A","B"]}],"flex":false},
   {"key":"ETP201","code":"ETP 201","title":"Entrepreneurship T","lecturer":"Nelson Owusu Boadi","sessions":[{"days":["Friday"],"start":"09:00","end":"11:00","venue":"BM 203","groups":["A","B"]}],"flex":false}
  ],
  "HND Statistics": [
   {"key":"STA313","code":"STA 313","title":"Statistical Quality Control","lecturer":"Dr. Samuel Baffoe","sessions":[{"days":["Tuesday"],"start":"06:00","end":"08:00","venue":"AS 208","groups":["A"]},{"days":["Friday"],"start":"16:00","end":"18:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"STA311","code":"STA 311","title":"Multivariate Data Analysis","lecturer":"Prof. G.K. Abledu","sessions":[{"days":["Tuesday"],"start":"08:00","end":"10:00","venue":"AS 208","groups":["A"]},{"days":["Friday"],"start":"14:00","end":"16:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"STA315","code":"STA 315","title":"Statistical Report Writing","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"AS 208","groups":["A"]},{"days":["Friday"],"start":"06:00","end":"08:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"STA317","code":"STA 317","title":"Official Statistics I","lecturer":"Prof. Enock Minta Ampaw","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"AS 208","groups":["A"]},{"days":["Thursday"],"start":"06:00","end":"08:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"STA319","code":"STA 319","title":"Actuarial Science I","lecturer":"Mr. Reuben Semevoh","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"AS 208","groups":["A"]},{"days":["Thursday"],"start":"14:00","end":"16:00","venue":"AS 208","groups":["A"]}],"flex":false},
   {"key":"ETP319","code":"ETP 319","title":"Entrepreneurship T","lecturer":"Nelson Owusu Boadi","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AS 208","groups":["A"]}],"flex":false}
  ]
 },
 "400": {
  "B.Tech Accountancy": [
   {"key":"BACT403","code":"BACT 403","title":"Oil and Gas Accounting","lecturer":"Dr. Eic Kofi Boadi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BACT407","code":"BACT 407","title":"Business Research Methods","lecturer":"Mr. Francis Baidoo","sessions":[{"days":["Monday"],"start":"11:00","end":"14:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BACT409","code":"BACT 409","title":"Strategic Management","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BACT411","code":"BACT 411","title":"Fundamentals of Business Analytics","lecturer":"Dr. Victor Curtis Lartey","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS F4","groups":[]}],"flex":false},
   {"key":"BACT401","code":"BACT 401","title":"Corporate Reporting II","lecturer":"Mr. Mawutorwu Doe","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"SGS F4","groups":[]}],"flex":false}
  ],
  "B.Tech Automotive Engineering": [
   {"key":"AME487","code":"AME 487","title":"Vehicle Dynamics","lecturer":"Mr. James Oteng","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"AME481","code":"AME 481","title":"Automotive Control","lecturer":"Dr. Gabriel Kofi Osei","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"FE 223/224","groups":["A"]}],"flex":false},
   {"key":"AME485","code":"AME 485","title":"Automotive Component Design","lecturer":"Mr. Felix Quarshigah","sessions":[{"days":["Wednesday"],"start":"14:00","end":"20:00","venue":"FE 225/226","groups":["A"]}],"flex":false},
   {"key":"LAN485","code":"LAN 485","title":"Law of Business & Carriage","lecturer":"Mrs. Dorothy Mamphey-Otibo","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FE 225/226","groups":["A"]}],"flex":false}
  ],
  "B.Tech Biomedical Engineering": [
   {"key":"BME409","code":"BME 409","title":"Biomedical Laser Instrumentation","lecturer":"Mr. Samuel Tsiboa Assumang","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME411","code":"BME 411","title":"Telemedicine and Archival Communication Systems","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME407","code":"BME 407","title":"Virtual Instrumentation Design for Medical Systems LAB","lecturer":"Ms. Perpetual Seyram Dzivor","sessions":[{"days":["Thursday"],"start":"16:00","end":"18:00","venue":"Biomedical Lab","groups":["A"]}],"flex":false},
   {"key":"BME401","code":"BME 401","title":"Biomedical Control Systems","lecturer":"Mr. Kwadwo Owusu-Ansah","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS S3","groups":["A"]}],"flex":false},
   {"key":"BME405","code":"BME 405","title":"Virtual Instrumentation Design for Medical Systems","lecturer":"Mr. David Anderson Ebo","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS S3","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (BST)": [
   {"key":"QSCP403","code":"QSCP 403","title":"Measurement of Building Service Works","lecturer":"Mr. Michael Mayebi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BSE403","code":"BSE 403","title":"Hot Water and Heating Systems","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BSE407","code":"BSE 407","title":"Drainage Systems in Building","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BSE409","code":"BSE 409","title":"Fire Fundamentals","lecturer":"Mr. Prince Yeboah","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BSE401","code":"BSE 401","title":"Building Performance Diagnosis and Management","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"14:00","end":"17:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BTC403","code":"BTC 403","title":"Integrated Project","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"BSE411","code":"BSE 411","title":"Engineering Experimental Design","lecturer":"Dr. King Solomon Akorli","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BSE405","code":"BSE 405","title":"Acoustics Engineering","lecturer":"Mr. Evans Arhin","sessions":[{"days":["Wednesday"],"start":"11:00","end":"14:00","venue":"AS 110","groups":["A"]}],"flex":false},
   {"key":"BTC401","code":"BTC 401","title":"Technical Report Writing","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (CTM)": [
   {"key":"CTM403","code":"CTM 403","title":"Introduction to RS and GIS in Construction","lecturer":"Mr. Ishmael Bekoe","sessions":[{"days":["Monday"],"start":"10:00","end":"12:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"CTM401","code":"CTM 401","title":"Introduction to Mechanisation in Construction","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"QSCP401","code":"QSCP 401","title":"Project Cost Management","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC403","code":"BTC 403","title":"Integrated Project","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"CTM407","code":"CTM 407","title":"Building Maintenance","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"CTM405","code":"CTM 405","title":"Construction Productivity and Quality Management","lecturer":"Dr. John Cobbina","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC401","code":"BTC 401","title":"Technical Report Writing","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (QSCP)": [
   {"key":"QSCP403","code":"QSCP 403","title":"Measurement of Building Service Works","lecturer":"Mr. Michael Mayebi","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"QSCP405","code":"QSCP 405","title":"Project Feasibility Analysis and Valuation","lecturer":"Dr. Simon O. Ametepey","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"QSCP401","code":"QSCP 401","title":"Project Cost Management","lecturer":"Dr. Richard Kadan","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC403","code":"BTC 403","title":"Integrated Project","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"CTM407","code":"CTM 407","title":"Building Maintenance","lecturer":"Ms. Abigail Arthur","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"CTM405","code":"CTM 405","title":"Construction Productivity and Quality Management","lecturer":"Dr. John Cobbina","sessions":[{"days":["Wednesday"],"start":"11:00","end":"13:00","venue":"SGS F3","groups":["A"]}],"flex":false},
   {"key":"BTC401","code":"BTC 401","title":"Technical Report Writing","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "B.Tech Building Technology (Real Estate)": [
   {"key":"REM411","code":"REM 411","title":"Estate Management","lecturer":"Mrs. Miriam Dzifa Demanya-Tetteh","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"REM409","code":"REM 409","title":"Customary Land Law","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"REM403","code":"REM 403","title":"Corporate Finance","lecturer":"Prof. Eugene","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BTC403","code":"BTC 403","title":"Integrated Project","lecturer":"Dr. Emmanuel Frempong Jnr","sessions":[{"days":["Tuesday"],"start":"18:00","end":"20:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false},
   {"key":"REM401","code":"REM 401","title":"Real Estate Taxation and Statutory","lecturer":"Dr. Rexford Asianoah","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"REM403B","code":"REM 403","title":"Environmental Management and Development","lecturer":"Mr. Alfred Awuah","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"REM407","code":"REM 407","title":"Advanced Valuation","lecturer":"Mrs. Miriam Dzifa Demanya-Tetteh","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"AS 108","groups":["A"]}],"flex":false},
   {"key":"BTC401","code":"BTC 401","title":"Technical Report Writing","lecturer":"Mr. Edmund Obiri-Yeboah","sessions":[{"days":["Friday"],"start":"06:00","end":"08:00","venue":"FBMS Theatre","groups":["A"]}],"flex":false}
  ],
  "B.Tech Civil Engineering": [
   {"key":"CEB415","code":"CEB 415","title":"Civil Engineering Design","lecturer":"Marcos Aboagye / Eric Sackey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB413","code":"CEB 413","title":"Estimation of Civil Engineering Works","lecturer":"Dr. Alexander Fordjour","sessions":[{"days":["Tuesday"],"start":"12:00","end":"14:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB403","code":"CEB 403","title":"Geotechnical Engineering II","lecturer":"Dr. Augustine Lawer Korli","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB405","code":"CEB 405","title":"Environmental Quality Engineering II","lecturer":"Dr. Frank Owusu Adjei","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB407","code":"CEB 407","title":"Water Resources Engineering","lecturer":"Prof. Samuel Anim Ofosu","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"ETP417","code":"ETP 417","title":"Entrepreneurship","lecturer":"General Studies","sessions":[{"days":["Wednesday"],"start":"18:00","end":"20:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB409","code":"CEB 409","title":"Highway Engineering II","lecturer":"Mr. Kwame A.O. Agyekum","sessions":[{"days":["Thursday"],"start":"06:00","end":"09:00","venue":"SGS F2","groups":["A"]}],"flex":false},
   {"key":"CEB411","code":"CEB 411","title":"Application of GIS to Civil Engineering","lecturer":"Prof. Clement Nyamekye","sessions":[{"days":["Thursday"],"start":"12:00","end":"15:00","venue":"FBNE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"CEB401","code":"CEB 401","title":"Structural Engineering","lecturer":"Mr. Michael Okine","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"SGS F2","groups":["A"]}],"flex":false}
  ],
  "B.Tech Electrical & Electronics Engineering": [
   {"key":"BEEE401","code":"BEEE 401","title":"Project Work I","lecturer":"","sessions":[{"days":["Monday","Tuesday","Wednesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":[]}],"flex":true},
   {"key":"BEEE403","code":"BEEE 403","title":"Industrial Attachment (Internship)","lecturer":"","sessions":[{"days":["Monday","Tuesday","Wednesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":[]}],"flex":true}
  ],
  "B.Tech Energy Systems Engineering": [
   {"key":"RENE455","code":"RENE 455","title":"CAD/CAE","lecturer":"Mr. Joshua Hayford Nyarko","sessions":[{"days":["Monday"],"start":"06:00","end":"08:00","venue":"Amatrol Lab","groups":["A"]}],"flex":false},
   {"key":"RENE451","code":"RENE 451","title":"Energy Management","lecturer":"Dr. Kofi Nyarko Ampaw","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE453","code":"RENE 453","title":"Renewable Energy Economics","lecturer":"Mr. Isaac Kwasi Yankey","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"RENE459","code":"RENE 459","title":"Renewable Energy System Design and Simulations","lecturer":"Prof. Divine Atsu / Mr. Emmanuel Okoh Agyemang / Mr. Isaac Kwasi Yankey","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"AD 204","groups":["A"]}],"flex":false},
   {"key":"ETP151","code":"ETP 151","title":"Entrepreneurship and Small Business Management","lecturer":"Prof. Eugene Okyere Kwakye","sessions":[{"days":["Wednesday"],"start":"12:00","end":"15:00","venue":"AD 203","groups":["A"]}],"flex":false},
   {"key":"LAN151","code":"LAN 151","title":"Law of Business & Carriage","lecturer":"Mrs. Dorothy Mamphey-Otibo","sessions":[{"days":["Thursday"],"start":"15:00","end":"17:00","venue":"FE 225/226","groups":["A"]}],"flex":false}
  ],
  "B.Tech Environmental Management Technology": [
   {"key":"ENMT401","code":"ENMT 401","title":"Internship","lecturer":"","sessions":[{"days":["Monday","Tuesday","Wednesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]}],"flex":true},
   {"key":"ENMT403","code":"ENMT 403","title":"Project I","lecturer":"","sessions":[{"days":["Monday","Tuesday","Wednesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":["A"]}],"flex":true}
  ],
  "B.Tech Fashion & Textile": [
   {"key":"BFT409","code":"BFT 409","title":"Beauty Culture","lecturer":"Dr. Dymphna Bakker-Edoh","sessions":[{"days":["Monday"],"start":"09:00","end":"12:00","venue":"SGS LR 3","groups":["A"]}],"flex":false},
   {"key":"BFT401","code":"BFT 401","title":"Collection and Sampling (Pattern Development)","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Monday"],"start":"15:00","end":"18:00","venue":"SGS LR 3","groups":["A"]}],"flex":false},
   {"key":"BFT403","code":"BFT 403","title":"Collection Production (Toiling)","lecturer":"Ms. Rose Dogbey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"SGS LR 2","groups":["A"]}],"flex":false},
   {"key":"BFT405","code":"BFT 405","title":"Advance Millinery and Accessories","lecturer":"Dr. Dymphna Bakker-Edoh","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"SGS LR 3","groups":["A"]}],"flex":false},
   {"key":"BFT407","code":"BFT 407","title":"Textiles Printing","lecturer":"","sessions":[{"days":["Thursday"],"start":"09:00","end":"12:00","venue":"SGS F2","groups":["A"]}],"flex":false}
  ],
  "B.Tech Food Technology": [
   {"key":"BFT400","code":"BFT 400","title":"Project Work & Seminar","lecturer":"Dr. Gladys Apreh Siaw","sessions":[{"days":["Monday","Tuesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":[]}],"flex":true},
   {"key":"BFT401","code":"BFT 401","title":"Internship","lecturer":"Dr. Gladys Apreh Siaw","sessions":[{"days":["Monday","Tuesday","Thursday","Friday"],"start":"06:00","end":"20:00","venue":"","groups":[]}],"flex":true}
  ],
  "B.Tech Integrated Development Planning": [
   {"key":"PLC459","code":"PLC 459","title":"Development Financing and Administration","lecturer":"Dr. Clement Mintah","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC453","code":"PLC 453","title":"Seminar VII","lecturer":"Ishmael Bekoe / Dr. Clement Mintah","sessions":[{"days":["Monday"],"start":"14:00","end":"20:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"PLC460","code":"PLC 460","title":"Urban Planning Design","lecturer":"Ishmael Bekoe","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC457","code":"PLC 457","title":"Project Planning and Analysis","lecturer":"Dr. Clement Mintah","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC461","code":"PLC 461","title":"Transportation Planning","lecturer":"Ishmael Bekoe","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"AS 110","groups":[]}],"flex":false},
   {"key":"PLC451","code":"PLC 451","title":"Planning Theory","lecturer":"Prof. Samuel Kwoffie","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"AS 110","groups":[]}],"flex":false}
  ],
  "B.Tech Marketing": [
   {"key":"BTM407","code":"BTM 407","title":"Marketing Research","lecturer":"Dr. Joseph Frempong","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM409","code":"BTM 409","title":"Management Information for Marketing","lecturer":"Prof. Edward Markwei Martey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"FE 325/326","groups":[]}],"flex":false},
   {"key":"BTM401","code":"BTM 401","title":"Global Marketing","lecturer":"Dr. Dennis Owusu Amofah","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"FE 325/326","groups":[]}],"flex":false},
   {"key":"BTM305","code":"BTM 305","title":"ICT for Business","lecturer":"Mr. Franklin A. Degadzor","sessions":[{"days":["Wednesday"],"start":"09:00","end":"11:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM411","code":"BTM 411","title":"Project Management","lecturer":"Mr. Isaac Tornyi","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"FE 227/228","groups":[]}],"flex":false},
   {"key":"BTM403","code":"BTM 403","title":"Strategic Management","lecturer":"Dr. Samuel K. Ayittah","sessions":[{"days":["Friday"],"start":"11:00","end":"14:00","venue":"FE 225/226","groups":[]}],"flex":false},
   {"key":"BTM405","code":"BTM 405","title":"Hospitality and Tourism Marketing","lecturer":"Dr. George Aboagye Agyeman","sessions":[{"days":["Friday"],"start":"15:00","end":"18:00","venue":"FE 227/228","groups":[]}],"flex":false}
  ],
  "B.Tech Mechatronics": [
   {"key":"MTR455","code":"MTR 455","title":"Computer Network Communication","lecturer":"Mr. Derrick Attoh Tettey","sessions":[{"days":["Monday"],"start":"08:00","end":"11:00","venue":"FOE COMP. LAB","groups":["A"]}],"flex":false},
   {"key":"MTR453","code":"MTR 453","title":"Systems Design Engineering","lecturer":"Obed Doku","sessions":[{"days":["Monday"],"start":"12:00","end":"15:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR451","code":"MTR 451","title":"Lighting Systems Engineering II","lecturer":"Dr. Francis Otuboah","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 103","groups":["A"]}],"flex":false},
   {"key":"MTR479","code":"MTR 479","title":"Global Production Engineering II","lecturer":"Richard Mensah","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"AS 103","groups":["A"]}],"flex":false}
  ],
  "B.Tech Medical Laboratory Technology": [
   {"key":"MLS409","code":"MLS 409","title":"Chemical Pathology IV","lecturer":"Dr. Samuel Ametepe","sessions":[{"days":["Monday"],"start":"09:00","end":"11:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"MLS417","code":"MLS 417","title":"Health Law and Ethics","lecturer":"Seth Tenkorang Boateng","sessions":[{"days":["Monday"],"start":"14:00","end":"17:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"MLS401","code":"MLS 401","title":"Microbiology VII (Virology)","lecturer":"Mr. Aaron Siaw Kwakye","sessions":[{"days":["Monday"],"start":"18:00","end":"20:00","venue":"CCB 302","groups":["A"]}],"flex":false},
   {"key":"MLS413","code":"MLS 413","title":"Haematology IV","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Tuesday"],"start":"13:00","end":"15:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"MLS405","code":"MLS 405","title":"Histopathology III","lecturer":"Dr. Augustine Badu","sessions":[{"days":["Tuesday"],"start":"15:00","end":"17:00","venue":"CCB 301","groups":["A"]}],"flex":false},
   {"key":"MLS401P","code":"MLS 401","title":"Microbiology VII (Virology) Practical","lecturer":"Mr. Aaron Siaw Kwakye","sessions":[{"days":["Friday"],"start":"06:00","end":"20:00","venue":"Laboratory","groups":["A"]}],"flex":false},
   {"key":"MLS407P","code":"MLS 407","title":"Histopathology III Practical","lecturer":"Dr. Augustine Badu","sessions":[{"days":["Friday"],"start":"06:00","end":"20:00","venue":"Laboratory","groups":["A"]}],"flex":false},
   {"key":"MLS411P","code":"MLS 411","title":"Chemical Pathology IV Practical","lecturer":"Dr. Samuel Ametepe","sessions":[{"days":["Friday"],"start":"06:00","end":"20:00","venue":"Laboratory","groups":["A"]}],"flex":false},
   {"key":"MLS415P","code":"MLS 415","title":"Haematology Practical IV","lecturer":"Dr. Francis Abeku Ussher","sessions":[{"days":["Friday"],"start":"06:00","end":"20:00","venue":"Laboratory","groups":["A"]}],"flex":false}
  ],
  "B.Tech Procurement & Supply Science": [
   {"key":"BPS405","code":"BPS 405","title":"Contract Management and Administration","lecturer":"Dr. Thomas Akrofi","sessions":[{"days":["Thursday"],"start":"13:00","end":"16:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"BPS407","code":"BPS 407","title":"Operation Management","lecturer":"Dr. Dennis Amoako","sessions":[{"days":["Thursday"],"start":"17:00","end":"20:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"BPS403","code":"BPS 403","title":"Risk Management and Supply Chain Vulnerability","lecturer":"Frank K. Takyi","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"CCB 101","groups":[]}],"flex":false},
   {"key":"BPS401","code":"BPS 401","title":"E-Supply Chain Management","lecturer":"Godfred O. Bempah","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"CCB 101","groups":[]}],"flex":false}
  ],
  "B.Tech Telecommunication Engineering": [
   {"key":"BTEL403","code":"BTEL 403","title":"Wireless and Mobile Communication","lecturer":"Dr. Shaddrack Y. Nusenu","sessions":[{"days":["Monday"],"start":"06:00","end":"09:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"BTEL413","code":"BTEL 413","title":"Microprocessors and Microcontrollers","lecturer":"Dr. Patrick A. Agbemabiese","sessions":[{"days":["Monday"],"start":"17:00","end":"20:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"BTEL405","code":"BTEL 405","title":"Satellite Communications","lecturer":"Dr. Shaddrack Y. Nusenu","sessions":[{"days":["Wednesday"],"start":"06:00","end":"09:00","venue":"AS 105","groups":["A"]}],"flex":false},
   {"key":"BTEL417","code":"BTEL 417","title":"Engineering Profession and Ethics","lecturer":"Dr. Shaddrack Y. Nusenu","sessions":[{"days":["Wednesday"],"start":"15:00","end":"17:00","venue":"AS 105","groups":["A"]}],"flex":false}
  ],
  "BSc Public Administration": [
   {"key":"BPA403","code":"BPA 403","title":"Public Sector Financial Management","lecturer":"Dr. Victor Curtis Lartey","sessions":[{"days":["Tuesday"],"start":"06:00","end":"09:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"BPA407","code":"BPA 407","title":"Quantitative Methods","lecturer":"Prof. Enock Minta Ampaw","sessions":[{"days":["Tuesday"],"start":"12:00","end":"15:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"BPA405","code":"BPA 405","title":"Operation Management","lecturer":"Dr. Frank Nana Otoo","sessions":[{"days":["Tuesday"],"start":"17:00","end":"20:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"BPA401","code":"BPA 401","title":"Local Government Administration","lecturer":"Rev. Dr. Samuel Okae Adjei","sessions":[{"days":["Wednesday"],"start":"09:00","end":"12:00","venue":"BM 210","groups":[]}],"flex":false},
   {"key":"BPA409","code":"BPA 409","title":"Compulsory Issues in Public Administration","lecturer":"Mr. Jude T. Adjoe","sessions":[{"days":["Wednesday"],"start":"14:00","end":"17:00","venue":"BM 210","groups":[]}],"flex":false}
  ],
  "Graphic Design": [
   {"key":"BGD409","code":"BGD 409","title":"Corporate Branding","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Tuesday"],"start":"09:00","end":"12:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD413","code":"BGD 413","title":"Print Finishing and Quality Control","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Tuesday"],"start":"14:00","end":"16:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD401","code":"BGD 401","title":"Seminar in Graphics","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Thursday"],"start":"12:00","end":"14:00","venue":"SGS F3","groups":[]}],"flex":false},
   {"key":"BGD407","code":"BGD 407","title":"2D Animation","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Thursday"],"start":"15:00","end":"18:00","venue":"FBNE COMP. LAB","groups":[]}],"flex":false},
   {"key":"BGD405","code":"BGD 405","title":"Trends in Environmental Graphic Design","lecturer":"Dr. Elizabeth Ampomah Nyarko","sessions":[{"days":["Friday"],"start":"06:00","end":"09:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD411","code":"BGD 411","title":"Media Planning and Direct Mail Advertising","lecturer":"Mr. Richard Asiedu","sessions":[{"days":["Friday"],"start":"12:00","end":"15:00","venue":"SGS F2","groups":[]}],"flex":false},
   {"key":"BGD403","code":"BGD 403","title":"Digital Printing Technology","lecturer":"Mr. Justice Koranteng","sessions":[{"days":["Friday"],"start":"16:00","end":"18:00","venue":"SGS F2","groups":[]}],"flex":false}
  ]
 }
};
