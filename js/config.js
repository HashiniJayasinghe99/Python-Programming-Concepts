/* ==========================================================================
   Site settings for accounts, the leaderboard and certificates.

   1. Create a free Firebase project and paste its web-app config below
      (see FIREBASE_SETUP.md for the step-by-step guide).
   2. While apiKey is empty the site runs in DEMO MODE: accounts, XP and
      certificates are stored only in this browser, so you can try everything
      before connecting Firebase.
   ========================================================================== */
window.PPC_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  // Printed on every certificate.
  courseName: "Python Programming Concepts",
  courseSubtitle: "Diploma Module",
  issuerName: "Hashini Nishadi Jayasinghe",
  issuerTitle: "Course Lecturer"
};
