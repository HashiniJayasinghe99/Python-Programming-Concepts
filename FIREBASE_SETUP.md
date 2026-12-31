# Connecting Google sign-in (Firebase)

Student accounts, the leaderboard and certificates are stored in Firebase, which is free for a class of this size (Spark plan). Until you finish these steps the site runs in **demo mode**, which saves accounts in the browser only.

Setup takes about 10 minutes.

## 1. Create the project
1. Go to <https://console.firebase.google.com> and click **Create a project**. Use any name, such as `ppc-course`. You can turn Google Analytics off.
2. On the project home page, click the **Web** icon (`</>`) to add a web app. Give it a nickname and leave Firebase Hosting unticked. Then click **Register app**.
3. Firebase shows a `firebaseConfig` block. Copy its values into `js/config.js`:

   ```js
   firebase: {
     apiKey: "AIza...",
     authDomain: "ppc-course.firebaseapp.com",
     projectId: "ppc-course",
     storageBucket: "ppc-course.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   },
   ```
   These values are safe to publish. Access to your data is controlled by the security rules in step 3, not by keeping these values secret.

## 2. Turn on Google sign-in
1. Go to **Build → Authentication → Get started → Sign-in method → Google**. Click **Enable**, choose a support email, then **Save**.
2. Go to **Authentication → Settings → Authorized domains → Add domain** and add the address the site is served from, for example `yourname.github.io`. `localhost` is already allowed for testing.

**Username and password accounts:** in **Sign-in method**, also enable **Email/Password**. Students pick a username; the site turns it into a placeholder address ending in `@students.ppc.example.com`. No email is ever sent, so a forgotten password cannot be reset. If that happens, delete the account under **Authentication → Users**; the student creates it again and starts with no marks.

## 3. Create the database and its rules
1. Go to **Build → Firestore Database → Create database**. Pick the location closest to your students, then start in **production mode**.
2. Open the **Rules** tab, replace everything with the contents of `firestore.rules` from this folder (it holds the rules for both apps that share this project, so if the other app's rules have changed, merge those changes in first), and click **Publish**.

## 4. Test it
Sign-in does not work when a page is opened as a file (`file:///...`), so serve the folder over http:

```
python -m http.server 8000
```

Then open <http://localhost:8000/quizzes.html>, sign in with Google, and register. Your new user appears under **Firestore → ppc_users** and **ppc_leaderboard**.

## Lecturer notes
- **Fixing a student's details:** edit their document in **Firestore → ppc_users**. Students can also change their full name and nickname on **My Progress**.
- **Removing someone from the leaderboard:** delete their document in **Firestore → ppc_leaderboard**.
- **Revoking a certificate:** delete its document in **Firestore → ppc_certificates**. Its link then shows "Certificate not found".
- **Fairness:** XP comes only from finishing quizzes, the auto-marked Part A, finished slides and study days. Self-marked Parts B and C never add XP. Scores are still worked out in the browser, though, so a student with web-development skills could fake their own XP up to the course maximum (2750). Fully cheat-proof marking would need server-side checking (Firebase Cloud Functions, which needs the paid Blaze plan).
- **Changing the rules of the game:** XP values, levels and badges are in `js/gamify.js`. Certificate wording and the signer's name are in `js/config.js`. If you raise the maximum XP, update the `xp <= 2750` limit in `firestore.rules` too.
