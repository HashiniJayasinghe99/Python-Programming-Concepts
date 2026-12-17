/* ==========================================================================
   Python Programming Concepts - Session Quiz Bank
   Each quiz: 60 minutes, 100 marks
     Part A  15 MCQs x 2 marks          = 30 marks  (~15 min)
     Part B  3 structured questions x 10 = 30 marks  (~20 min)
     Part C  2 practical tasks (15 + 25) = 40 marks  (~25 min)
   Text fields: `backticks` render as inline code. Model answers use \n for new lines.
   ========================================================================== */
window.QUIZ_DATA = {

/* ------------------------------------------------------------------ S1 */
1: {
  title: "Introduction to Programming & Computer Fundamentals",
  topics: ["What is programming", "Input → Processing → Output", "Hardware vs software", "CPU, RAM, storage", "Program execution cycle & interpreters", "Flowchart symbols", "Sequence, decision & loop flowcharts"],
  practicalNote: "Part C is a flowchart design task. Draw your flowcharts on paper (or in a drawing app) and describe each step in the answer box below, top to bottom, naming the symbol you used for each step.",
  mcq: [
    { q: "Which statement best describes programming?", o: ["Repairing the physical parts of a computer", "Giving a computer a clear, step-by-step set of instructions to solve a problem", "Typing documents quickly on a keyboard", "Connecting a computer to the internet"], a: 1, e: "Programming is the process of giving a computer precise, step-by-step instructions to solve a problem or complete a task." },
    { q: "What is the correct order of the basic computer model?", o: ["Output → Processing → Input", "Processing → Input → Output", "Input → Processing → Output", "Input → Output → Processing"], a: 2, e: "Every computer takes data in (Input), works on it (Processing) and produces a result (Output)." },
    { q: "Which of the following is an example of hardware?", o: ["The operating system", "A Python program file", "A RAM stick", "A text editor"], a: 2, e: "Hardware is the physical part of a computer you can touch. A RAM stick is physical; the others are software." },
    { q: "Which component is described as the \"brain\" of the computer that performs calculations and makes decisions?", o: ["CPU", "Monitor", "Hard disk", "Keyboard"], a: 0, e: "The CPU (Central Processing Unit) carries out calculations and decisions using the fetch-decode-execute cycle." },
    { q: "Which component keeps data permanently, even when the power is switched off?", o: ["RAM", "CPU", "Hard disk / SSD (storage)", "Mouse"], a: 2, e: "Storage (hard disk or SSD) is permanent. RAM is temporary and is cleared when the power goes off." },
    { q: "What is the main role of RAM (memory)?", o: ["To display output on the screen", "To provide fast, temporary storage while a program is running", "To permanently store files after shutdown", "To translate Python into machine language"], a: 1, e: "RAM is fast, temporary storage used by programs while they run." },
    { q: "How does Python run your source code?", o: ["It uses an interpreter that reads and executes the code line by line", "It needs no translation at all", "The monitor translates it into pictures", "It converts it into a flowchart first"], a: 0, e: "Python uses an interpreter, which executes code line by line, so you see results and errors immediately." },
    { q: "At the lowest level, what does a computer truly understand?", o: ["English sentences", "Flowcharts", "Electrical signals represented as 0s and 1s", "Python keywords"], a: 2, e: "Computers only understand binary (0s and 1s). Programming languages act as translators between human ideas and machine instructions." },
    { q: "Which flowchart symbol represents the Start or End of a flowchart?", o: ["Rectangle", "Diamond", "Parallelogram", "Oval"], a: 3, e: "The oval (terminator) marks Start and End." },
    { q: "Which symbol should you use for the step \"Read the user's age\"?", o: ["Oval", "Parallelogram", "Diamond", "Rectangle"], a: 1, e: "Reading input or displaying output is shown with a parallelogram." },
    { q: "Which symbol must be used for a Yes/No (True/False) question?", o: ["Rectangle", "Arrow", "Diamond", "Oval"], a: 2, e: "Any decision with a Yes/No answer must be a diamond. Using a rectangle for a decision is a common mistake." },
    { q: "A rectangle in a flowchart represents…", o: ["A decision", "A process, calculation or action", "Input or output", "The direction of flow"], a: 1, e: "Rectangles hold processes such as calculations or actions, e.g. `counter = counter + 1`." },
    { q: "A flowchart where each step leads directly to the next, with no decisions or loops, shows which structure?", o: ["Sequence structure", "Decision structure", "Loop structure", "Nested structure"], a: 0, e: "The Morning Routine flowchart was a pure sequence: one step after another." },
    { q: "In the Even/Odd flowchart, what does the decision `N % 2 == 0` check?", o: ["Whether N is greater than 2", "Whether N divided by 2 leaves a remainder of 0", "Whether N equals 2", "Whether N is a decimal number"], a: 1, e: "`%` (modulo) gives the remainder. A remainder of 0 when divided by 2 means the number is even." },
    { q: "How many exit arrows should every decision diamond have?", o: ["One", "Exactly two (Yes and No)", "Three", "As many as you like"], a: 1, e: "A diamond needs exactly two exits, Yes and No. Leaving only one exit is a common flowchart mistake." }
  ],
  structured: [
    { q: "Computer fundamentals", parts: [
      { q: "Define programming and explain why we need programming languages to communicate with computers.", m: 3, ans: "Programming is giving a computer a clear, precise, step-by-step set of instructions to solve a problem or complete a task (1).\nComputers only understand electrical signals / 0s and 1s (1), so a programming language acts as a translator between human ideas and machine instructions (1)." },
      { q: "Using the Input → Processing → Output model, describe what happens at a supermarket point-of-sale (POS) machine. Give one example for each stage.", m: 4, ans: "Input: item barcodes scanned / quantities typed by the cashier (1).\nProcessing: the program looks up prices and calculates the total, tax and stock levels (1).\nOutput: the total shown on the screen / receipt printed (1).\nCorrect order Input → Processing → Output clearly explained (1)." },
      { q: "Distinguish between hardware and software, giving one example of each.", m: 3, ans: "Hardware: the physical parts you can touch, e.g. keyboard, monitor, RAM (1 + example 0.5).\nSoftware: the instructions/programs that tell the hardware what to do; cannot be physically touched, e.g. operating system, a Python program (1 + example 0.5)." }
    ]},
    { q: "Data flow and program execution", parts: [
      { q: "State TWO differences between RAM (memory) and storage (hard disk/SSD).", m: 4, ans: "Any two, 2 marks each:\n- RAM is temporary (data lost when power is off); storage is permanent.\n- RAM is used while a program is running; storage keeps files/programs for later.\n- RAM is much faster to access than storage." },
      { q: "Describe the program execution cycle, from source code to output.", m: 3, ans: "The programmer writes source code (1) → a compiler/interpreter translates it into machine language (1) → the computer executes it and the result (output) is shown to the user (1)." },
      { q: "Python uses an interpreter. Explain why this makes Python beginner-friendly.", m: 3, ans: "An interpreter reads and executes code line by line (1) rather than translating the whole program at once (1), so beginners see results and error messages immediately and can fix problems quickly (1)." }
    ]},
    { q: "Flowcharts", code: `   ▭ Read mark
        │
   ▭ Is mark >= 50 ?
        │ Yes
   ▱ Print "Pass"
        │
    (  End  )`, codeLabel: "A student's flowchart", parts: [
      { q: "Name the FIVE standard flowchart symbols and state what each one represents.", m: 5, ans: "1 mark each:\nOval: Start / End.\nParallelogram: Input / Output.\nRectangle: Process / calculation / action.\nDiamond: Decision (Yes/No question).\nArrow: Flow of control / direction." },
      { q: "Give TWO reasons why we design a flowchart before writing code.", m: 2, ans: "Any two, 1 mark each:\n- Forces you to think about the logic, not the syntax.\n- It is language-independent (same flowchart → Python, Java, C++).\n- Logic mistakes become visible early, before they become bugs.\n- Easier to discuss and correct as a group than code." },
      { q: "The flowchart above is meant to print Pass or Fail for a mark. Identify THREE mistakes in it.", m: 3, ans: "Any three, 1 mark each:\n- There is no Start oval.\n- \"Read mark\" is input, so it should be a parallelogram, not a rectangle.\n- The decision \"Is mark >= 50?\" is in a rectangle; it must be a diamond.\n- The decision has only one exit; the No branch (Print \"Fail\") is missing." }
    ]}
  ],
  practical: [
    { title: "Ticket Price Flowchart", m: 15,
      task: "Design a flowchart for a cinema ticket machine. The machine reads the customer's age. If the age is less than 12 it displays \"Child ticket: Rs. 100\", otherwise it displays \"Adult ticket: Rs. 200\".",
      req: ["Use the correct standard symbol for every step.", "Label both exits of the decision Yes and No.", "Both paths must rejoin and finish at one End."],
      solution: `        ( Start )
            │
     ▱ Read age
            │
     ◇ Is age < 12 ?
       │Yes          │No
       ▼             ▼
 ▱ Print "Child   ▱ Print "Adult
   ticket: Rs.100"  ticket: Rs.200"
       │             │
       └──────┬──────┘
              ▼
          (  End  )`, solutionLabel: "Model flowchart",
      rubric: [["Start and End ovals present", 2], ["Input shown in a parallelogram (Read age)", 3], ["Decision in a diamond with the correct condition (age < 12)", 4], ["Both exits labelled Yes / No and lead to the correct outputs", 3], ["Outputs in parallelograms, paths rejoin before End", 3]] },
    { title: "Numbers 1 to 10 with Even/Odd Labels", m: 25,
      task: "Combine the ideas from Flowchart 3 (Even/Odd) and Flowchart 5 (Print 1 to 10). Design ONE flowchart that goes through the numbers 1 to 10 and, for each number, prints the number followed by \"Even\" or \"Odd\".",
      req: ["Use a counter variable that starts at 1.", "Use a loop decision that stops after 10.", "Use a second decision with the modulo (%) operator to test even/odd.", "Show the loop-back arrow clearly."],
      sample: "1 Odd\n2 Even\n3 Odd\n...\n10 Even",
      solution: `            ( Start )
                │
       ▭ Set counter = 1
                │
   ┌──▶ ◇ Is counter <= 10 ? ──No──▶ ( End )
   │            │Yes
   │   ◇ Is counter % 2 == 0 ?
   │      │Yes            │No
   │      ▼               ▼
   │ ▱ Print counter,  ▱ Print counter,
   │     "Even"            "Odd"
   │      └───────┬───────┘
   │              ▼
   │   ▭ counter = counter + 1
   │              │
   └──────────────┘   (loop back)`, solutionLabel: "Model flowchart",
      rubric: [["Start and End ovals", 2], ["Counter initialised to 1 in a rectangle", 4], ["Loop decision diamond (counter <= 10) with Yes/No exits, No goes to End", 5], ["Even/odd decision using counter % 2 == 0", 6], ["Correct outputs in parallelograms for both branches", 4], ["Counter incremented and loop-back arrow returns to the loop decision", 4]] }
  ]
},

/* ------------------------------------------------------------------ S2 */
2: {
  title: "Python Setup, First Program & Flowchart Review",
  topics: ["Why Python", "Installing Python & PATH", "IDEs (IDLE, VS Code, PyCharm, Replit)", "print()", "Comments", "Running .py files", "SyntaxError & NameError", "Flowchart-to-code translation"],
  mcq: [
    { q: "Python was named after…", o: ["A large snake", "The British comedy group \"Monty Python\"", "Its inventor's surname", "A Greek god"], a: 1, e: "Python was named after Monty Python, not the snake." },
    { q: "When installing Python on Windows, which checkbox is most important to tick before clicking Install?", o: ["Install for all users", "Add Python to PATH", "Disable path length limit", "Create desktop shortcut"], a: 1, e: "Forgetting \"Add Python to PATH\" is the most common setup error: the terminal won't recognise the `python` command." },
    { q: "Which command confirms that Python installed correctly?", o: ["`python --version`", "`install python`", "`run python`", "`print(version)`"], a: 0, e: "Typing `python --version` in a terminal shows the installed version." },
    { q: "Which editor comes bundled with Python and is the simplest option for beginners?", o: ["PyCharm", "VS Code", "IDLE", "Replit"], a: 2, e: "IDLE is installed together with Python." },
    { q: "What does this line display?", code: `print("Hello, World!")`, o: ["`\"Hello, World!\"` (with the quotes)", "Hello, World!", "print Hello, World!", "Nothing, it causes an error"], a: 1, e: "print() displays the text inside the quotation marks, without the quotes themselves." },
    { q: "Which file extension should a Python program be saved with?", o: [".txt", ".python", ".py", ".exe"], a: 2, e: "Python source files use the .py extension, e.g. `hello.py`." },
    { q: "Which symbol starts a comment in Python?", o: ["//", "#", "<!--", "**"], a: 1, e: "Anything after `#` on a line is a comment." },
    { q: "What does Python do with comments when the program runs?", o: ["Prints them on the screen", "Ignores them", "Treats them as errors", "Runs them before the rest of the code"], a: 1, e: "Comments are notes for humans; Python ignores them." },
    { q: "Running `Print(\"Hi\")` (capital P) produces which error?", o: ["SyntaxError", "NameError", "TypeError", "No error"], a: 1, e: "Python is case-sensitive: `print` exists but `Print` does not, so a NameError is raised." },
    { q: "Running `print(\"Hello World)` produces which error?", o: ["NameError", "ValueError", "SyntaxError", "No error"], a: 2, e: "The closing quotation mark is missing, so Python cannot tell where the text ends: SyntaxError." },
    { q: "When translating a flowchart to Python, a parallelogram (Input/Output) usually becomes…", o: ["an if statement", "`print()` or `input()`", "a while loop", "a comment"], a: 1, e: "I/O shapes map to `print()` (output) or `input()` (input)." },
    { q: "A decision diamond in a flowchart becomes which Python construct?", o: ["An if statement", "A print() call", "A variable", "A comment"], a: 0, e: "Diamond (Decision) → `if` statement." },
    { q: "A loop-back arrow in a flowchart becomes…", o: ["an if statement", "an input() call", "a while or for loop", "the end of the file"], a: 2, e: "Repetition shown by a loop-back arrow maps to a `while` or `for` loop." },
    { q: "In IDLE, which key runs the current program?", o: ["F1", "F5", "Ctrl + S", "Enter"], a: 1, e: "Press F5 in IDLE to run the file." },
    { q: "Why must you save your file before running it?", o: ["Python only runs files with long names", "Python runs the version saved on disk, not what is on your screen", "Saving checks the spelling", "Unsaved files run twice"], a: 1, e: "If you don't save, Python runs the old saved version of the file." }
  ],
  structured: [
    { q: "Python and the development environment", parts: [
      { q: "Give THREE reasons why Python is a popular first programming language.", m: 3, ans: "Any three, 1 mark each:\n- Easy to read: code looks almost like plain English.\n- Widely used: web apps, data analysis, automation, AI.\n- Career relevance (software development, data analysis, testing, AI/ML).\n- Large global community → many learning resources and libraries." },
      { q: "List the steps to install Python on a Windows computer and confirm that it works.", m: 4, ans: "1. Go to python.org/downloads (1).\n2. Download the installer and run it (1).\n3. Tick \"Add Python to PATH\" before clicking Install (1).\n4. Open a terminal/command prompt and type `python --version` to confirm (1)." },
      { q: "A student forgot to tick \"Add Python to PATH\". What problem will they see, and why?", m: 3, ans: "When they type `python` in the terminal, it is not recognised as a command (1).\nThis is because the terminal does not know where Python is installed (1).\nFix: re-run the installer and tick \"Add Python to PATH\" (1)." }
    ]},
    { q: "Finding errors", code: `# Greeting program
Print("Welcome to Python)
print("Let's begin")   # start`, codeLabel: "greeting.py", parts: [
      { q: "Line 2 contains TWO mistakes. Identify each mistake and name the type of error it causes.", m: 4, ans: "Mistake 1: `Print` has a capital P. Python is case-sensitive → NameError (2).\nMistake 2: the closing quotation mark is missing → SyntaxError (2).\n(Python reports the SyntaxError first, because it checks syntax before running.)" },
      { q: "Rewrite line 2 correctly.", m: 2, ans: "`print(\"Welcome to Python\")` (lowercase print 1, closing quote 1)" },
      { q: "Which parts of the program are comments, and what effect do they have on the output?", m: 2, ans: "`# Greeting program` (line 1) and `# start` at the end of line 3 are comments (1).\nThey have no effect on the output; Python ignores them (1)." },
      { q: "What advice would you give a beginner about reading Python error messages?", m: 2, ans: "Read the error message from the bottom up (1): the last line tells you the error type and what went wrong, and the message shows the line number where it happened (1)." }
    ]},
    { q: "From flowchart to code", code: `n = int(input("Enter a number: "))
if n % 2 == 0:
    print("Even")
else:
    print("Odd")`, codeLabel: "evenodd.py", parts: [
      { q: "Copy and complete the mapping: Oval → ?, Parallelogram → ?, Rectangle → ?, Diamond → ?, Loop-back arrow → ?", m: 5, ans: "1 mark each:\nOval (Start/End) → nothing to write / start and end of the file.\nParallelogram (I/O) → `print()` or `input()`.\nRectangle (Process) → a calculation or variable assignment.\nDiamond (Decision) → an `if` statement.\nLoop-back arrow → a `while` or `for` loop." },
      { q: "For each of lines 1, 2 and 3 of the program above, name the flowchart symbol it comes from and explain what the line does.", m: 3, ans: "Line 1: parallelogram (input). Reads a number from the user and stores it in n (1).\nLine 2: diamond (decision). Checks whether n divided by 2 leaves remainder 0 (1).\nLine 3: parallelogram (output). Displays \"Even\" when the condition is True (1)." },
      { q: "What will the program print if the user enters 7? Explain.", m: 2, ans: "It prints `Odd` (1), because 7 % 2 is 1, so the condition is False and the else branch runs (1)." }
    ]}
  ],
  practical: [
    { title: "About Me Program", m: 15,
      task: "Write a program called `about_me.py` that prints three lines about you: your name, the course you are studying, and your favourite subject.",
      req: ["Start the file with a comment explaining what the program does.", "Use three separate print() statements.", "Add at least one inline comment (a comment at the end of a line of code).", "The program must run without errors."],
      sample: "My name is Nadeesha\nI am studying Python Programming Concepts\nMy favourite subject is Mathematics",
      solution: `# about_me.py - prints a short introduction about me
print("My name is Nadeesha")
print("I am studying Python Programming Concepts")   # course name
print("My favourite subject is Mathematics")`,
      rubric: [["Header comment explaining the program", 3], ["Three correct print() statements with matching quotes and brackets", 6], ["At least one inline comment", 2], ["Correct lowercase `print`; runs without errors", 4]] },
    { title: "Translate a Flowchart into Python", m: 25,
      task: "Translate the flowchart below into a Python program using a while loop.",
      code: `        ( Start )
            │
   ▭ counter = 1
            │
┌──▶ ◇ counter <= 5 ? ──No──▶ ▱ Print "Finished!" ──▶ ( End )
│           │Yes
│   ▱ Print "Line", counter
│           │
│   ▭ counter = counter + 1
│           │
└───────────┘`, codeLabel: "Flowchart to translate",
      req: ["Every flowchart shape must have a matching line of code.", "Add a comment beside each line naming the flowchart symbol it comes from.", "\"Finished!\" must be printed only once, after the loop."],
      sample: "Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nFinished!",
      solution: `counter = 1                 # ▭ counter = 1
while counter <= 5:         # ◇ counter <= 5 ?
    print("Line", counter)  # ▱ Print "Line", counter
    counter = counter + 1   # ▭ counter = counter + 1
print("Finished!")          # ▱ Print "Finished!"`,
      rubric: [["Counter initialised to 1", 3], ["Correct while condition with colon", 5], ["Loop body indented: prints \"Line\" and counter", 5], ["Counter updated inside the loop (no infinite loop)", 5], ["\"Finished!\" printed once, outside the loop", 4], ["Comments map each line to a flowchart symbol", 3]] }
  ]
},

/* ------------------------------------------------------------------ S3 */
3: {
  title: "Variables, Data Types & Input/Output",
  topics: ["Variables & assignment", "Naming rules", "str, int, float, bool", "type()", "int(), float(), str() conversion", "input()", "Concatenation & f-strings", "Input → Process → Output template"],
  mcq: [
    { q: "What is a variable?", o: ["A fixed number that can never change", "A named location in memory that stores a value which can change", "A type of error message", "A Python keyword"], a: 1, e: "A variable is a labelled box in memory holding a value we can use, change and reuse." },
    { q: "How should `x = 5` be read in Python?", o: ["x equals 5 forever", "Is x equal to 5?", "x is assigned the value 5", "Compare x with 5"], a: 2, e: "`=` means assignment: store the value on the right in the variable on the left." },
    { q: "Which of these is a VALID variable name?", o: ["`1name`", "`first name`", "`student_name`", "`for`"], a: 2, e: "Names must start with a letter or underscore, contain no spaces, and must not be keywords." },
    { q: "Why can't `class` be used as a variable name?", o: ["It is too short", "It is a reserved Python keyword", "It contains no digits", "It is written in lowercase"], a: 1, e: "Keywords like `class`, `if`, `for` are reserved by Python." },
    { q: "In Python, `Age` and `age` are…", o: ["the same variable", "two different variables", "both invalid names", "keywords"], a: 1, e: "Python is case-sensitive, so `Age ≠ age`." },
    { q: "What does `print(type(3.14))` display?", o: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'bool'>"], a: 2, e: "3.14 is a decimal number: float." },
    { q: "What is the data type of the value `True`?", o: ["str", "bool", "int", "float"], a: 1, e: "True and False are boolean (bool) values." },
    { q: "What is the data type of `\"25\"` (with quotation marks)?", o: ["int", "float", "str", "bool"], a: 2, e: "Anything inside quotes is a string, even if it looks like a number." },
    { q: "What does `int(\"25\")` produce?", o: ["The string \"25\"", "The integer 25", "The float 25.0", "An error"], a: 1, e: "int() converts text that looks like a whole number into an integer." },
    { q: "What happens when Python runs `int(\"hello\")`?", o: ["It returns 0", "It returns \"hello\"", "It raises a ValueError", "It raises a NameError"], a: 2, e: "You can only convert text that actually looks like a number; otherwise ValueError." },
    { q: "What data type does `input()` always return?", o: ["int", "float", "str (string)", "It depends on what the user types"], a: 2, e: "input() ALWAYS returns a string, even if the user types a number." },
    { q: "What happens here if the user types 20?", code: `age = input("Age: ")
print(age + 1)`, o: ["Prints 21", "Prints 201", "Raises a TypeError", "Prints 20"], a: 2, e: "age is the string \"20\". Adding a string and an integer raises a TypeError; convert with int() first." },
    { q: "What does this code print?", code: `name = "Nimal"
age = 19
print(f"{name} will be {age + 1}")`, o: ["{name} will be {age + 1}", "Nimal will be 20", "Nimal will be 191", "name will be 20"], a: 1, e: "In an f-string, expressions inside { } are evaluated and inserted." },
    { q: "What is the result of `str(25) + \"5\"`?", o: ["30", "\"255\"", "\"30\"", "TypeError"], a: 1, e: "str(25) is \"25\"; joining two strings gives \"255\"." },
    { q: "Which line correctly reads a height such as 1.72 from the user so it can be used in calculations?", o: ["`height = input(\"Height: \")`", "`height = int(input(\"Height: \"))`", "`height = float(input(\"Height: \"))`", "`height = str(input(\"Height: \"))`"], a: 2, e: "A decimal value needs float(). int(\"1.72\") would raise a ValueError." }
  ],
  structured: [
    { q: "Variables and naming", parts: [
      { q: "Define a variable and explain it using the \"labelled box\" analogy.", m: 2, ans: "A variable is a named location in memory that stores a value which can change while the program runs (1).\nLike a labelled storage box: the label is the variable name and the content is its value (1)." },
      { q: "State whether each name is VALID or INVALID, and give a reason for each invalid one:\n(i) `total_marks` (ii) `2nd_place` (iii) `first name` (iv) `_count` (v) `if` (vi) `score-2`", m: 6, ans: "1 mark each:\n(i) valid.\n(ii) invalid: cannot start with a digit.\n(iii) invalid: spaces not allowed.\n(iv) valid: may start with an underscore.\n(v) invalid: `if` is a Python keyword.\n(vi) invalid: hyphen not allowed (only letters, digits, underscores)." },
      { q: "Explain why `x = 5` in Python is not the same as \"x equals 5\" in mathematics.", m: 2, ans: "In Python `=` is the assignment operator: it stores the value on the right into the variable on the left (1). It is an instruction, not a statement of equality; the value can be changed later, and comparison uses `==` (1)." }
    ]},
    { q: "Data types and conversion", parts: [
      { q: "State the data type of each value: (i) `42` (ii) `3.0` (iii) `\"3.0\"` (iv) `False` (v) `\"True\"`", m: 5, ans: "1 mark each:\n(i) int (ii) float (iii) str (iv) bool (v) str (it is in quotes)." },
      { q: "What does the built-in `type()` function do? Give an example.", m: 2, ans: "It tells you the data type of a value (1).\ne.g. `print(type(25))` → `<class 'int'>` (1)." },
      { q: "State the result of each, or the error raised: (i) `int(\"7\")` (ii) `float(\"2.5\")` (iii) `int(\"seven\")`", m: 3, ans: "(i) 7 (an integer) (1)\n(ii) 2.5 (a float) (1)\n(iii) ValueError: \"seven\" does not look like a number (1)" }
    ]},
    { q: "Input and output", code: `name = input("Name: ")
age = input("Age: ")
print("Hello " + name)
print("Next year you will be", age + 1)`, codeLabel: "profile.py", parts: [
      { q: "Which line causes an error, and what is the name of the error?", m: 2, ans: "Line 4 (1). TypeError (1)." },
      { q: "Explain why the error happens.", m: 3, ans: "input() always returns a string (1), so age holds text such as \"19\" (1). Python cannot add a string and an integer (`age + 1`) (1)." },
      { q: "Rewrite the program so that it works correctly.", m: 3, ans: "`name = input(\"Name: \")`\n`age = int(input(\"Age: \"))`  ← convert to int (2)\n`print(\"Hello \" + name)`\n`print(\"Next year you will be\", age + 1)` (1)" },
      { q: "Rewrite the last line using an f-string.", m: 2, ans: "`print(f\"Next year you will be {age + 1}\")` (f prefix 1, expression in braces 1)" }
    ]}
  ],
  practical: [
    { title: "Student Profile Card", m: 15,
      task: "Write a program that asks the user for their name, student ID, age and GPA, then prints a neatly labelled profile card. Finally, print the user's age in 5 years' time.",
      req: ["Keep the student ID as a string.", "Convert age to an int and GPA to a float.", "Use clear labels for every output line.", "Use at least one f-string."],
      sample: "Enter your name: Sanduni\nEnter your student ID: DIP2026-014\nEnter your age: 19\nEnter your GPA: 3.45\n------ Profile ------\nName: Sanduni\nStudent ID: DIP2026-014\nAge: 19\nGPA: 3.45\nIn 5 years you will be 24 years old.",
      solution: `name = input("Enter your name: ")
student_id = input("Enter your student ID: ")
age = int(input("Enter your age: "))
gpa = float(input("Enter your GPA: "))

print("------ Profile ------")
print("Name:", name)
print("Student ID:", student_id)
print("Age:", age)
print("GPA:", gpa)
print(f"In 5 years you will be {age + 5} years old.")`,
      rubric: [["Four inputs collected with clear prompts", 4], ["Correct conversions: age int, GPA float, ID kept as string", 4], ["Labelled output for all four values", 3], ["Age in 5 years calculated correctly using an f-string", 3], ["Meaningful variable names, runs without errors", 1]] },
    { title: "Shop Bill Calculator", m: 25,
      task: "A small shop needs a program to print a bill. Ask the user for the item name, the unit price (may contain cents) and the quantity (a whole number). Calculate the total cost and print a receipt.",
      req: ["Use the correct data type for each input.", "Store the total in a new variable.", "Print the receipt using labels; use at least one f-string.", "Print the data type of the total using type()."],
      sample: "Item name: Notebook\nUnit price (Rs.): 120.50\nQuantity: 4\n===== RECEIPT =====\nItem: Notebook\nUnit price: Rs. 120.5\nQuantity: 4\nTotal: Rs. 482.0\nType of total: <class 'float'>",
      solution: `# Shop bill: Input -> Process -> Output
item = input("Item name: ")
price = float(input("Unit price (Rs.): "))
quantity = int(input("Quantity: "))

total = price * quantity          # process

print("===== RECEIPT =====")
print(f"Item: {item}")
print(f"Unit price: Rs. {price}")
print(f"Quantity: {quantity}")
print(f"Total: Rs. {total}")
print("Type of total:", type(total))`,
      rubric: [["Item name read as a string", 2], ["Price converted with float()", 4], ["Quantity converted with int()", 4], ["Total calculated and stored in a variable", 5], ["Labelled receipt output, including at least one f-string", 6], ["type() used to show the data type of the total", 2], ["Follows Input → Process → Output order; runs without errors", 2]] }
  ]
},

/* ------------------------------------------------------------------ S4 */
4: {
  title: "Operators & Expressions",
  topics: ["Arithmetic operators (+ - * / // % **)", "Modulo uses", "Comparison operators", "Logical operators (and, or, not)", "Operator precedence", "Flowcharts for calculations", "ZeroDivisionError & TypeError"],
  mcq: [
    { q: "What is the result of `7 / 2`?", o: ["3", "3.5", "1", "4"], a: 1, e: "`/` always performs true division and returns a float." },
    { q: "What is the result of `7 // 2`?", o: ["3.5", "4", "3", "1"], a: 2, e: "`//` is floor division: it divides and rounds down." },
    { q: "What is the result of `17 % 5`?", o: ["3", "2", "3.4", "12"], a: 1, e: "17 ÷ 5 = 3 remainder 2. `%` gives the remainder." },
    { q: "What is the result of `2 ** 3`?", o: ["6", "5", "8", "9"], a: 2, e: "`**` is the exponent (power) operator: 2 × 2 × 2 = 8." },
    { q: "What is the value of `3 + 4 * 2`?", o: ["14", "11", "10", "24"], a: 1, e: "Multiplication happens before addition: 3 + 8 = 11." },
    { q: "What is the value of `(3 + 4) * 2`?", o: ["11", "14", "10", "24"], a: 1, e: "Parentheses have the highest precedence: 7 × 2 = 14." },
    { q: "What does `5 != 3` evaluate to?", o: ["True", "False", "2", "Error"], a: 0, e: "`!=` means \"not equal to\". 5 is not equal to 3, so True." },
    { q: "What does `10 > 5 and 3 > 5` evaluate to?", o: ["True", "False", "10", "Error"], a: 1, e: "`and` needs both sides True. `3 > 5` is False, so the whole expression is False." },
    { q: "What does `True or False` evaluate to?", o: ["True", "False", "None", "Error"], a: 0, e: "`or` needs at least one side to be True." },
    { q: "What does `not (5 >= 5)` evaluate to?", o: ["True", "False", "5", "Error"], a: 1, e: "`5 >= 5` is True; `not` reverses it to False." },
    { q: "What happens when Python evaluates `\"5\" + 3`?", o: ["8", "\"53\"", "TypeError", "ValueError"], a: 2, e: "You cannot add a string and an integer directly; convert first." },
    { q: "What happens when Python evaluates `10 / 0`?", o: ["0", "Infinity", "ZeroDivisionError", "None"], a: 2, e: "Dividing by zero raises a ZeroDivisionError." },
    { q: "Which of these operators has the HIGHEST precedence?", o: ["+", "*", "**", "and"], a: 2, e: "Order: ( ) → ** → * / // % → + - → comparisons → not → and → or." },
    { q: "What does this code print?", code: `total_minutes = 135
hours = total_minutes // 60
minutes = total_minutes % 60
print(hours, minutes)`, o: ["2.25 0", "2 15", "1 75", "2 25"], a: 1, e: "135 // 60 = 2 hours, 135 % 60 = 15 minutes." },
    { q: "Which expression is True only when `n` is even?", o: ["`n / 2 == 0`", "`n % 2 == 0`", "`n // 2 == 1`", "`n % 2 == 1`"], a: 1, e: "An even number leaves remainder 0 when divided by 2." }
  ],
  structured: [
    { q: "Arithmetic operators", parts: [
      { q: "Using `total = price * 3` as an example, explain the terms operator, operand and expression.", m: 3, ans: "Operator: the symbol that performs the operation, here `*` (1).\nOperands: the values the operator works on, here `price` and `3` (1).\nExpression: the combination of operands and operators that produces a value, here `price * 3` (1)." },
      { q: "Evaluate: (i) `15 // 4` (ii) `15 % 4` (iii) `15 / 4` (iv) `2 ** 4`", m: 4, ans: "1 mark each:\n(i) 3 (ii) 3 (iii) 3.75 (iv) 16" },
      { q: "Describe TWO real-world uses of the modulo operator (%).", m: 3, ans: "Any two (1.5 each):\n- Even/odd checking: `n % 2 == 0`.\n- Clock arithmetic: converting minutes to hours and minutes using `minutes % 60`.\n- Cyclic patterns: e.g. deciding which of 3 shifts someone works with `day_number % 3`." }
    ]},
    { q: "Comparison and logical operators", parts: [
      { q: "Explain the difference between `=` and `==`, with an example of each.", m: 3, ans: "`=` is assignment: it stores a value, e.g. `x = 5` (1.5).\n`==` is comparison: it asks a question and returns True/False, e.g. `x == 5` (1.5)." },
      { q: "Copy and complete the truth table for A and B, and A or B, for all four combinations of A and B.", m: 4, ans: "A=True, B=True → and: True, or: True\nA=True, B=False → and: False, or: True\nA=False, B=True → and: False, or: True\nA=False, B=False → and: False, or: False\n(1 mark per correct row)" },
      { q: "Given `age = 16` and `has_id = True`, evaluate: (i) `age >= 18 and has_id` (ii) `age >= 18 or has_id` (iii) `not has_id`", m: 3, ans: "(i) False: age >= 18 is False (1)\n(ii) True: has_id is True (1)\n(iii) False (1)" }
    ]},
    { q: "Operator precedence", parts: [
      { q: "List these operators from highest to lowest precedence: `+`, `( )`, `and`, `**`, `*`, `==`", m: 3, ans: "`( )` → `**` → `*` → `+` → `==` → `and` (deduct 1 mark per misplaced operator, minimum 0)" },
      { q: "Evaluate `10 + 6 / 2 * 3 - 2 ** 2` step by step, showing the order of operations.", m: 4, ans: "2 ** 2 = 4 (1)\n6 / 2 = 3.0, then 3.0 * 3 = 9.0 (1)\n10 + 9.0 = 19.0, then 19.0 - 4 = 15.0 (1)\nFinal answer: 15.0 (1)" },
      { q: "A student wrote `bmi = weight / height * height`. Explain why this gives the wrong answer and correct it.", m: 3, ans: "/ and * have equal precedence and run left to right, so it calculates (weight / height) * height = weight (1.5).\nCorrect: `bmi = weight / (height ** 2)` or `weight / height ** 2` (1.5)." }
    ]}
  ],
  practical: [
    { title: "Time Converter", m: 15,
      task: "Write a program that reads a total number of seconds and converts it into hours, minutes and seconds using floor division (//) and modulo (%).",
      req: ["Read the total seconds as an integer.", "Use // and % only, no decimal division.", "Print the result clearly labelled."],
      sample: "Enter total seconds: 3725\n3725 seconds = 1 hours, 2 minutes, 5 seconds",
      solution: `total_seconds = int(input("Enter total seconds: "))

hours = total_seconds // 3600
remaining = total_seconds % 3600
minutes = remaining // 60
seconds = remaining % 60

print(f"{total_seconds} seconds = {hours} hours, {minutes} minutes, {seconds} seconds")`,
      rubric: [["Input converted to int", 2], ["Hours calculated with // 3600", 3], ["Remaining seconds found with % 3600", 3], ["Minutes and seconds calculated correctly with // and %", 4], ["Clear labelled output; correct result for 3725", 3]] },
    { title: "Electricity Bill Calculator", m: 25,
      task: "The electricity board charges Rs. 25.50 per unit plus a fixed charge of Rs. 400. Write a program that reads the number of units used and whether the customer is a senior citizen (yes/no), then prints the bill and two True/False checks.",
      req: ["bill = units × 25.50 + 400, printed rounded to 2 decimal places with round().", "Print \"High usage:\" followed by a comparison that is True when units are more than 100.", "Print \"Subsidy eligible:\" followed by a logical expression that is True when units are 60 or less OR the customer is a senior citizen.", "Use comparison and logical operators only; if statements are not needed."],
      sample: "Units used: 80\nSenior citizen? (yes/no): no\nTotal bill: Rs. 2440.0\nHigh usage: False\nSubsidy eligible: False",
      solution: `RATE = 25.50
FIXED_CHARGE = 400

units = int(input("Units used: "))
senior = input("Senior citizen? (yes/no): ")

bill = units * RATE + FIXED_CHARGE

print("Total bill: Rs.", round(bill, 2))
print("High usage:", units > 100)
print("Subsidy eligible:", units <= 60 or senior == "yes")`,
      rubric: [["Inputs read; units converted to int", 3], ["Bill formula correct (multiplication before addition)", 6], ["round(bill, 2) used for output", 3], ["High usage comparison `units > 100`", 4], ["Subsidy check uses `<=`, `==` and `or` correctly", 6], ["Clear labels, runs without errors", 3]] }
  ]
},

/* ------------------------------------------------------------------ S5 */
5: {
  title: "Data Structures: Lists, Tuples & Sets",
  topics: ["Why data structures", "Lists, indexing & negative indexing", "Slicing", "append, insert, remove, pop, sort, reverse", "len(), in, +", "Tuples (immutable)", "Sets (unique, unordered)", "Choosing a structure", "IndexError & TypeError"],
  mcq: [
    { q: "Which brackets are used to create a list?", o: ["( )", "[ ]", "{ }", "< >"], a: 1, e: "Lists use square brackets, tuples round brackets, sets curly braces." },
    { q: "Given `fruits = [\"apple\", \"banana\", \"cherry\", \"date\"]`, what is `fruits[2]`?", o: ["banana", "cherry", "date", "apple"], a: 1, e: "Indexing starts at 0: 0 apple, 1 banana, 2 cherry." },
    { q: "Using the same list, what is `fruits[-1]`?", o: ["apple", "An error", "date", "cherry"], a: 2, e: "Negative indexing counts from the end; -1 is the last item." },
    { q: "Given `numbers = [10, 20, 30, 40, 50]`, what is `numbers[1:3]`?", o: ["[10, 20, 30]", "[20, 30, 40]", "[20, 30]", "[10, 20]"], a: 2, e: "Slicing includes the start index (1) but excludes the stop index (3)." },
    { q: "Using the same list, what is `numbers[:2]`?", o: ["[10, 20]", "[10, 20, 30]", "[30, 40, 50]", "[20]"], a: 0, e: "A blank start means \"from the beginning\", up to (not including) index 2." },
    { q: "Which list method adds an item to the END of a list?", o: ["insert()", "append()", "add()", "pop()"], a: 1, e: "`append(x)` adds x to the end. `insert(i, x)` adds at a position." },
    { q: "What is printed?", code: `marks = [3, 1, 2]
marks.sort()
print(marks)`, o: ["[3, 1, 2]", "[1, 2, 3]", "[3, 2, 1]", "None"], a: 1, e: "`sort()` arranges the list in ascending order, in place." },
    { q: "What does `fruits.pop(0)` do?", o: ["Adds an item at index 0", "Removes and returns the item at index 0", "Sorts the list", "Returns the length"], a: 1, e: "`pop(i)` removes the item at index i and gives it back." },
    { q: "What is `len([5, 10, 15])`?", o: ["15", "2", "3", "30"], a: 2, e: "len() returns the number of items." },
    { q: "What does `10 in [5, 10, 15]` evaluate to?", o: ["True", "False", "1", "10"], a: 0, e: "`in` tests membership and returns True/False." },
    { q: "Which statement about tuples is correct?", o: ["They are unordered", "They cannot contain duplicates", "They are ordered and cannot be changed after creation", "They use square brackets"], a: 2, e: "Tuples are ordered but immutable, written with ( )." },
    { q: "`coordinates = (6.9271, 79.8612)`. What happens when you run `coordinates[0] = 10`?", o: ["The value changes to 10", "TypeError", "IndexError", "A new tuple is created"], a: 1, e: "Tuples are immutable; assigning to an item raises a TypeError." },
    { q: "How many items does `{\"red\", \"green\", \"blue\", \"red\"}` contain?", o: ["4", "3", "2", "1"], a: 1, e: "Sets keep only unique values; the duplicate \"red\" is removed." },
    { q: "Which data structure is best for storing the 7 days of the week, which never change?", o: ["List", "Set", "Tuple", "A single string variable"], a: 2, e: "Use a tuple for fixed data that should never change." },
    { q: "Accessing `fruits[10]` on a 4-item list raises…", o: ["TypeError", "ValueError", "IndexError", "NameError"], a: 2, e: "The index does not exist, so IndexError. Check the length first." }
  ],
  structured: [
    { q: "Choosing data structures", parts: [
      { q: "What is a data structure, and why do we need one?", m: 2, ans: "A data structure organises multiple values together under a single variable name (1), so related data (e.g. a class list) can be stored and processed as a group instead of using many separate variables (1)." },
      { q: "Compare lists, tuples and sets under these headings: brackets used, ordered?, changeable?, duplicates allowed?", m: 6, ans: "List: [ ], ordered: yes, changeable: yes, duplicates: yes (2)\nTuple: ( ), ordered: yes, changeable: no, duplicates: yes (2)\nSet: { }, ordered: no, changeable: yes, duplicates: no (2)" },
      { q: "Which structure would you choose for each, and why? (i) unique student IDs registered for a club (ii) a fixed GPS coordinate pair", m: 2, ans: "(i) Set: guarantees every ID is unique (1).\n(ii) Tuple: the data should never change (1)." }
    ]},
    { q: "Tracing list methods", code: `items = ["rice", "milk", "eggs"]
items.append("bread")
items.insert(1, "sugar")
items.remove("milk")
first = items.pop(0)
print(items)
print(first, len(items))`, codeLabel: "shopping.py", parts: [
      { q: "Write down the contents of `items` after each of lines 2, 3, 4 and 5.", m: 5, ans: "Line 2: ['rice', 'milk', 'eggs', 'bread'] (1)\nLine 3: ['rice', 'sugar', 'milk', 'eggs', 'bread'] (1)\nLine 4: ['rice', 'sugar', 'eggs', 'bread'] (1)\nLine 5: ['sugar', 'eggs', 'bread'] and first = 'rice' (2)" },
      { q: "Write the exact output of the program.", m: 3, ans: "['sugar', 'eggs', 'bread'] (2)\nrice 3 (1)" },
      { q: "What would happen if the program then ran `print(items[5])`? Explain.", m: 2, ans: "IndexError (1): the list only has 3 items (indexes 0–2), so index 5 does not exist (1)." }
    ]},
    { q: "Indexing, slicing and built-in functions", code: `scores = [45, 78, 62, 90, 55, 78]`, codeLabel: "scores", parts: [
      { q: "Give the value of: (i) `scores[0]` (ii) `scores[-2]` (iii) `scores[2:5]` (iv) `scores[:3]`", m: 4, ans: "(i) 45 (1)\n(ii) 55 (1)\n(iii) [62, 90, 55] (1)\n(iv) [45, 78, 62] (1)" },
      { q: "What are `len(scores)` and `len(set(scores))`? What does the difference tell you?", m: 3, ans: "len(scores) = 6 (1); len(set(scores)) = 5 (1).\nThe set removed a duplicate, so the list contains at least one repeated score (78) (1)." },
      { q: "Write Python expressions to find the highest score, the total of all scores and the average score.", m: 3, ans: "Highest: `max(scores)` → 90 (1)\nTotal: `sum(scores)` → 408 (1)\nAverage: `sum(scores) / len(scores)` → 68.0 (1)" }
    ]}
  ],
  practical: [
    { title: "Subject List Manager", m: 15,
      task: "Write a program that manages a list of subjects using list methods.",
      req: ["Create a list containing 4 subjects.", "append() one new subject and insert() another at position 0.", "remove() one of the original subjects.", "sort() the list, then print it and the number of subjects using len().", "Print the first and last subjects using indexes (use a negative index for the last)."],
      sample: "Final list: ['Art', 'English', 'ICT', 'Mathematics', 'Science']\nNumber of subjects: 5\nFirst: Art\nLast: Science",
      solution: `subjects = ["Mathematics", "English", "Science", "History"]
subjects.append("ICT")
subjects.insert(0, "Art")
subjects.remove("History")
subjects.sort()

print("Final list:", subjects)
print("Number of subjects:", len(subjects))
print("First:", subjects[0])
print("Last:", subjects[-1])`,
      rubric: [["List of 4 subjects created with [ ]", 2], ["append() and insert(0, …) used correctly", 4], ["remove() used correctly", 2], ["sort() used and final list printed", 3], ["len() used for the count", 2], ["First item with [0] and last with [-1]", 2]] },
    { title: "Exam Scores Analyser", m: 25,
      task: "Write a program that analyses the exam scores of six students using lists, a tuple and a set.",
      req: ["Store the course details (\"PPC\", \"Diploma\") in a tuple and print them.", "Store these six scores in a list: 72, 85, 64, 90, 85, 58.", "Print the highest score (max), total (sum) and average rounded to 2 decimal places.", "Sort the scores, reverse them and use slicing to print the top 3 scores.", "Use a set to print the unique scores and print whether the list contains duplicates (True/False), without an if statement."],
      sample: "Course: ('PPC', 'Diploma')\nHighest: 90\nTotal: 454\nAverage: 75.67\nTop 3: [90, 85, 85]\nUnique scores: {64, 58, 72, 85, 90}\nHas duplicates: True",
      solution: `course = ("PPC", "Diploma")
scores = [72, 85, 64, 90, 85, 58]

print("Course:", course)
print("Highest:", max(scores))
print("Total:", sum(scores))
print("Average:", round(sum(scores) / len(scores), 2))

scores.sort()
scores.reverse()
print("Top 3:", scores[:3])

unique_scores = set(scores)
print("Unique scores:", unique_scores)
print("Has duplicates:", len(scores) != len(unique_scores))`,
      note: "The order of items printed for a set may differ on your computer; sets are unordered.",
      rubric: [["Tuple created with ( ) and printed", 3], ["Scores stored in a list", 2], ["max(), sum() and rounded average correct", 6], ["sort() + reverse() + slicing [:3] for the top 3", 6], ["set() used to show unique scores", 3], ["Duplicate check by comparing len(list) and len(set)", 5]] }
  ]
},

/* ------------------------------------------------------------------ S6 */
6: {
  title: "Conditional Statements (If, Elif, Else)",
  topics: ["Why decisions", "if / elif / else syntax", "Colons & indentation", "Only one branch runs", "Nested if", "Combining conditions with and / or / not", "Leap year logic", "Decision flowcharts"],
  mcq: [
    { q: "Every `if`, `elif` and `else` line must end with…", o: ["a semicolon ;", "a colon :", "a full stop .", "a bracket )"], a: 1, e: "A missing colon is one of the most common syntax errors." },
    { q: "How does Python know which lines belong inside an `if` block?", o: ["Curly braces { }", "Indentation", "The word end", "Blank lines"], a: 1, e: "Python uses indentation, not braces, to define blocks." },
    { q: "In an `if / elif / else` chain, how many blocks run for a given input?", o: ["All blocks whose conditions are True", "Exactly one: the first that matches (or else)", "None", "Always two"], a: 1, e: "Python checks top to bottom and stops at the first True condition; else catches the rest." },
    { q: "What is printed when `marks = 65`?", code: `if marks >= 75:
    print("Distinction")
elif marks >= 50:
    print("Pass")
else:
    print("Fail")`, o: ["Distinction", "Pass", "Fail", "Pass and Fail"], a: 1, e: "65 >= 75 is False; 65 >= 50 is True, so \"Pass\"." },
    { q: "What does this code print?", code: `x = 10
if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")`, o: ["A", "B", "A and B", "C"], a: 0, e: "x > 5 is True, so \"A\" is printed and the remaining branches are skipped, even though x > 8 is also True." },
    { q: "What is wrong with `if age = 18:`?", o: ["Nothing", "It should use `==` to compare; `=` is assignment, so this is a SyntaxError", "It needs a semicolon", "18 must be in quotes"], a: 1, e: "Comparisons always use `==`." },
    { q: "Which flowchart symbol does an `if` statement come from?", o: ["Oval", "Rectangle", "Diamond", "Parallelogram"], a: 2, e: "The diamond is a Yes/No decision, which becomes an `if`." },
    { q: "Using the rule `year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`, which year is a leap year?", o: ["1900", "2023", "2000", "2100"], a: 2, e: "2000 is divisible by 400. 1900 and 2100 are divisible by 100 but not 400; 2023 is not divisible by 4." },
    { q: "What is printed when `age = 16` and `has_ticket = True`?", code: `if age >= 18:
    if has_ticket:
        print("Welcome to the movie!")
    else:
        print("Please buy a ticket first.")
else:
    print("Sorry, this movie is 18+.")`, o: ["Welcome to the movie!", "Please buy a ticket first.", "Sorry, this movie is 18+.", "Nothing"], a: 2, e: "The outer condition (16 >= 18) is False, so the inner if is never checked." },
    { q: "Which single condition is equivalent to the nested `if a:` then `if b:`?", o: ["`if a or b:`", "`if a and b:`", "`if not a:`", "`if a == b:`"], a: 1, e: "Both conditions must be True, which is exactly what `and` means." },
    { q: "When does the `else` block run?", o: ["Always", "Only when the first `if` is True", "When none of the conditions above it are True", "Before the `if` is checked"], a: 2, e: "else catches every remaining case that didn't match any if/elif." },
    { q: "Using the grade calculator (A ≥ 75, B ≥ 65, C ≥ 50, otherwise F), what grade does `marks = 50` get?", o: ["A", "B", "C", "F"], a: 2, e: "50 is not ≥ 75 or ≥ 65, but it is ≥ 50, so grade C." },
    { q: "What error does this code produce?", code: `if score > 40:
print("Passed")`, o: ["NameError", "IndentationError", "TypeError", "No error"], a: 1, e: "The body of the if must be indented." },
    { q: "What is the logic problem in this code?", code: `if marks >= 50:
    print("Pass")
elif marks >= 75:
    print("Distinction")`, o: ["There is no else", "\"Distinction\" can never be printed, because any mark ≥ 75 is already caught by marks >= 50", "elif cannot follow if", "75 must be in quotes"], a: 1, e: "Order matters: put the strictest condition (≥ 75) first." },
    { q: "Which expression is True when `num` is between 1 and 10 inclusive?", o: ["`num >= 1 or num <= 10`", "`num >= 1 and num <= 10`", "`not num >= 1`", "`num > 1 and num < 10`"], a: 1, e: "Both limits must hold at the same time, so `and` with inclusive `>=` / `<=`." }
  ],
  structured: [
    { q: "Decision-making and syntax", code: `temp = int(input("Temperature: "))
if temp > 30
    print("Hot")
elif temp = 30:
    print("Exactly 30")
else:
print("Not hot")`, codeLabel: "weather.py", parts: [
      { q: "Explain why programs need to make decisions, and link your answer to flowcharts.", m: 2, ans: "Real programs must react differently depending on the situation/input, rather than just running top to bottom (1).\nThe diamond (Yes/No) symbol in a flowchart represents this decision, which becomes an `if` statement in Python (1)." },
      { q: "Explain the purpose of `if`, `elif` and `else`.", m: 3, ans: "`if`: runs its block only when its condition is True (1).\n`elif`: checks another condition, only if the earlier ones were False (1).\n`else`: runs when none of the conditions above it were True (1)." },
      { q: "The program above contains THREE errors. Identify each one and write the corrected program.", m: 5, ans: "Line 2: missing colon after `if temp > 30` (1)\nLine 4: `=` used instead of `==` (1)\nLine 7: `print(\"Not hot\")` is not indented under else (1)\nCorrected program (2):\n`temp = int(input(\"Temperature: \"))`\n`if temp > 30:`\n`    print(\"Hot\")`\n`elif temp == 30:`\n`    print(\"Exactly 30\")`\n`else:`\n`    print(\"Not hot\")`" }
    ]},
    { q: "Nested decisions", code: `age = int(input("Age: "))
member = input("Member? (yes/no): ")
if age >= 60:
    if member == "yes":
        print("Discount 30%")
    else:
        print("Discount 20%")
elif member == "yes":
    print("Discount 10%")
else:
    print("No discount")`, codeLabel: "discount.py", parts: [
      { q: "State the output for each input: (i) 65 / yes (ii) 65 / no (iii) 30 / yes (iv) 30 / no", m: 4, ans: "(i) Discount 30% (1)\n(ii) Discount 20% (1)\n(iii) Discount 10% (1)\n(iv) No discount (1)" },
      { q: "Rewrite the decision part of the program WITHOUT nesting, using combined conditions with `and`.", m: 4, ans: "`if age >= 60 and member == \"yes\":`\n`    print(\"Discount 30%\")`\n`elif age >= 60:`  (or `age >= 60 and member != \"yes\"`)\n`    print(\"Discount 20%\")`\n`elif member == \"yes\":`\n`    print(\"Discount 10%\")`\n`else:`\n`    print(\"No discount\")`\n(1 mark per correct branch)" },
      { q: "Which version do you find clearer, and why?", m: 2, ans: "Either answer with a sensible reason (2), e.g. the combined version is flatter and easier to read; or the nested version clearly shows the age decision is made first. Both versions are valid." }
    ]},
    { q: "Leap year logic", parts: [
      { q: "Explain the leap year rule used in class: `year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`.", m: 3, ans: "A year must be divisible by 4 (1)\nAND either not divisible by 100 (1)\nOR divisible by 400 (1)." },
      { q: "State whether each year is a leap year: (i) 2024 (ii) 1900 (iii) 2000 (iv) 2023", m: 4, ans: "(i) Leap: divisible by 4, not by 100 (1)\n(ii) Not leap: divisible by 100 but not 400 (1)\n(iii) Leap: divisible by 400 (1)\n(iv) Not leap: not divisible by 4 (1)" },
      { q: "Describe (or draw) the flowchart for the leap year checker.", m: 3, ans: "Start → ▱ Read year (1) → ◇ leap-year condition? (1) → Yes: ▱ Print \"Leap Year\" / No: ▱ Print \"Not a Leap Year\" → both rejoin → End (1)." }
    ]}
  ],
  practical: [
    { title: "Number Classifier", m: 15,
      task: "Write a program that reads a whole number and prints whether it is Positive, Negative or Zero. Then, in a separate decision, print whether it is Even or Odd.",
      req: ["Use an if / elif / else chain for Positive / Negative / Zero.", "Use a second if / else with the modulo operator for Even / Odd.", "Test with a positive, a negative and zero."],
      sample: "Enter a whole number: -7\nNegative\nOdd",
      solution: `n = int(input("Enter a whole number: "))

if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")

if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
      rubric: [["Input converted to int", 2], ["Correct if / elif / else for Positive / Negative / Zero", 6], ["Separate even/odd decision using % 2 == 0", 4], ["Correct colons and indentation throughout", 3]] },
    { title: "Grade & Scholarship System", m: 25,
      task: "Write a program that reads a student's name, marks (0–100) and attendance percentage. It validates the marks, prints a grade and checks scholarship eligibility.",
      req: ["If marks are less than 0 or greater than 100, print \"Invalid marks\" and nothing else.", "Otherwise print the grade: A (≥ 75), B (≥ 65), C (≥ 50), F (below 50).", "Also print \"Scholarship eligible\" if marks are 85 or above AND attendance is 80 or above, otherwise \"Not eligible for scholarship\".", "Use if / elif / else, a nested if and logical operators."],
      sample: "Name: Kasun\nMarks: 88\nAttendance (%): 92\nKasun's grade: A\nScholarship eligible",
      solution: `name = input("Name: ")
marks = float(input("Marks: "))
attendance = float(input("Attendance (%): "))

if marks < 0 or marks > 100:
    print("Invalid marks")
else:
    if marks >= 75:
        grade = "A"
    elif marks >= 65:
        grade = "B"
    elif marks >= 50:
        grade = "C"
    else:
        grade = "F"
    print(f"{name}'s grade: {grade}")

    if marks >= 85 and attendance >= 80:
        print("Scholarship eligible")
    else:
        print("Not eligible for scholarship")`,
      rubric: [["Three inputs with numeric conversion", 3], ["Validation using `or` for marks outside 0–100", 5], ["Grade chain in the correct order (strictest first)", 7], ["Scholarship check uses `and` with both conditions", 5], ["Grading/scholarship nested inside else, so it is skipped for invalid marks", 3], ["Clear output; correct colons and indentation", 2]] }
  ]
},

/* ------------------------------------------------------------------ S7 */
7: {
  title: "Loops: While & For",
  topics: ["Why loops", "while loops", "for loops over lists", "range(start, stop, step)", "break & continue", "Nested loops", "Infinite loops", "Accumulator pattern (running total)", "Off-by-one errors"],
  mcq: [
    { q: "What values does `range(5)` produce?", o: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "5"], a: 1, e: "range(stop) starts at 0 and stops before the stop value." },
    { q: "What values does `range(1, 6)` produce?", o: ["1, 2, 3, 4, 5, 6", "1, 2, 3, 4, 5", "2, 3, 4, 5, 6", "0, 1, 2, 3, 4, 5"], a: 1, e: "The stop value (6) is excluded." },
    { q: "What values does `range(1, 10, 2)` produce?", o: ["1, 3, 5, 7, 9", "2, 4, 6, 8", "1, 2, 3 … 10", "1, 3, 5, 7, 9, 11"], a: 0, e: "Start 1, step 2, stop before 10." },
    { q: "How many times does this loop print \"Hi\"?", code: `for i in range(2, 8):
    print("Hi")`, o: ["8", "7", "6", "5"], a: 2, e: "range(2, 8) gives 2, 3, 4, 5, 6, 7: six values." },
    { q: "What is the output?", code: `for number in range(1, 20):
    if number == 7:
        break
    print(number)`, o: ["1 to 19", "1 to 7", "1 to 6", "7 only"], a: 2, e: "break exits the loop as soon as number is 7, before it is printed." },
    { q: "What is the output?", code: `for number in range(1, 6):
    if number == 3:
        continue
    print(number)`, o: ["1 2", "1 2 4 5", "1 2 3 4 5", "3"], a: 1, e: "continue skips the rest of that pass (3 is not printed) but the loop keeps going." },
    { q: "A while loop repeats…", o: ["a fixed 10 times", "once for each item in a list", "as long as its condition remains True", "only once"], a: 2, e: "A while loop is condition-controlled." },
    { q: "What is the most common cause of an infinite while loop?", o: ["Using range()", "Forgetting to update the loop variable inside the loop", "Using print() inside the loop", "Using a colon"], a: 1, e: "If the variable never changes, the condition never becomes False." },
    { q: "An outer loop runs 3 times and the inner loop runs 3 times for each outer pass. How many times does the inner body run in total?", o: ["3", "6", "9", "27"], a: 2, e: "3 × 3 = 9 repetitions." },
    { q: "What is printed?", code: `total = 0
for i in range(1, 5):
    total = total + i
print(total)`, o: ["15", "10", "4", "5"], a: 1, e: "1 + 2 + 3 + 4 = 10 (5 is excluded)." },
    { q: "What is printed?", code: `count = 10
while count > 0:
    count = count - 3
print(count)`, o: ["0", "1", "-2", "-3"], a: 2, e: "10 → 7 → 4 → 1 → -2. Now count > 0 is False, so -2 is printed." },
    { q: "What is printed?", code: `total = 0
for i in range(1, 4):
    total = total + i
    print(total)`, o: ["6", "1 3 6 (on separate lines)", "1 2 3", "0 1 3"], a: 1, e: "print() is indented inside the loop, so the running total is printed every pass." },
    { q: "Which call produces the even numbers 2, 4, 6, 8, 10?", o: ["`range(2, 10, 2)`", "`range(0, 10, 2)`", "`range(2, 11, 2)`", "`range(1, 11, 2)`"], a: 2, e: "The stop value must be past 10 to include it, e.g. 11." },
    { q: "Which loop is the natural choice for visiting every item in a list?", o: ["for loop", "while True loop", "if statement", "Nested if"], a: 0, e: "`for item in my_list:` repeats once for each item." },
    { q: "What is the key difference between `break` and `continue`?", o: ["They are the same", "break exits the loop completely; continue skips to the next iteration", "continue exits the loop; break skips one iteration", "break only works in while loops"], a: 1, e: "break stops the loop; continue only skips the rest of the current pass." }
  ],
  structured: [
    { q: "Loop concepts", parts: [
      { q: "Explain why loops are useful in programming.", m: 2, ans: "Loops repeat a block of code many times without rewriting it (1), which makes code shorter, faster to write and easier to change, e.g. printing 1 to 100 with one loop instead of 100 print lines (1)." },
      { q: "Compare `while` and `for` loops, and state when you would use each.", m: 4, ans: "while: repeats as long as a condition is True (1); use when you don't know in advance how many repetitions are needed, e.g. repeat until the user types exit (1).\nfor: repeats once for each item in a sequence, such as a list or range() (1); use when the number of repetitions or the collection is known (1)." },
      { q: "Explain the difference between `break` and `continue`, giving a short example of each.", m: 4, ans: "break immediately exits the nearest loop (1), e.g. stop searching when the value is found / stop at 7 (1).\ncontinue skips the rest of the current iteration and moves to the next one (1), e.g. skip printing 3 but carry on with 4 and 5 (1)." }
    ]},
    { q: "Tracing a while loop", code: `n = 4
total = 0
i = 1
while i <= n:
    total = total + i * 2
    i = i + 1
print("Total:", total)`, codeLabel: "trace.py", parts: [
      { q: "Complete a trace table showing the values of `i` and `total` after each pass of the loop.", m: 5, ans: "Pass 1: i=1, total=2 (1)\nPass 2: i=2, total=6 (1)\nPass 3: i=3, total=12 (1)\nPass 4: i=4, total=20 (1)\nThen i becomes 5, 5 <= 4 is False and the loop ends (1)" },
      { q: "What is the exact output?", m: 2, ans: "Total: 20" },
      { q: "Rewrite the program using a for loop and range().", m: 3, ans: "`n = 4`\n`total = 0`\n`for i in range(1, n + 1):`  (2: range must include n)\n`    total = total + i * 2`\n`print(\"Total:\", total)` (1)" }
    ]},
    { q: "Loop mistakes and nested loops", code: `count = 1
while count <= 5:
    print(count)`, codeLabel: "counter.py", parts: [
      { q: "What happens when the program above runs? Explain why.", m: 3, ans: "It prints 1 forever: an infinite loop (1).\ncount is never updated inside the loop (1), so `count <= 5` is always True (1)." },
      { q: "Correct the program so it prints 1 to 5.", m: 2, ans: "Add `count = count + 1` (or `count += 1`), indented inside the loop after the print (2)." },
      { q: "A student wants to print 1 to 10 using `for i in range(1, 10):`. What is wrong? Give the fix.", m: 2, ans: "Off-by-one error: the stop value is excluded, so it prints only 1 to 9 (1). Fix: `range(1, 11)` (1)." },
      { q: "Predict the exact output of:\n`for row in range(1, 4):`\n`    for col in range(1, row + 1):`\n`        print(\"*\", end=\" \")`\n`    print()`", m: 3, ans: "*\n* *\n* * *\n(1 mark per correct row)" }
    ]}
  ],
  practical: [
    { title: "Sum and Average of N Numbers", m: 15,
      task: "Write a program that asks how many numbers the user wants to enter, then uses a loop to read each number and calculates the sum and the average.",
      req: ["Read N as an int.", "Use a for loop with range() to read N numbers (as floats).", "Keep a running total (accumulator).", "Print the sum and the average after the loop."],
      sample: "How many numbers? 4\nEnter number 1: 10\nEnter number 2: 20\nEnter number 3: 5\nEnter number 4: 15\nSum: 50.0\nAverage: 12.5",
      solution: `n = int(input("How many numbers? "))
total = 0

for i in range(1, n + 1):
    number = float(input(f"Enter number {i}: "))
    total = total + number

print("Sum:", total)
print("Average:", total / n)`,
      rubric: [["N read and converted to int", 2], ["Total initialised to 0 before the loop", 2], ["for loop with range() repeats exactly N times", 4], ["Each number read inside the loop and added to the total", 4], ["Sum and average printed after (outside) the loop", 3]] },
    { title: "Number Guessing Game", m: 25,
      task: "Write a guessing game. The secret number is 7. The user has at most 3 attempts to guess it. After each wrong guess, print \"Too high!\" or \"Too low!\". If the guess is correct, congratulate the user and stop the loop immediately. If all 3 attempts are used, print the secret number.",
      req: ["Use a while loop (or a for loop) that allows at most 3 attempts.", "Use if / elif / else to compare the guess with the secret number.", "Use break to stop the loop when the guess is correct.", "Print the attempt number on a correct guess.", "After the loop, print \"Out of attempts! The number was 7\" only if the user never guessed it."],
      sample: "Guess the number (1-10): 4\nToo low!\nGuess the number (1-10): 9\nToo high!\nGuess the number (1-10): 7\nCorrect! You got it in 3 attempt(s).",
      solution: `secret = 7
attempts = 0
guessed = False

while attempts < 3:
    guess = int(input("Guess the number (1-10): "))
    attempts = attempts + 1
    if guess == secret:
        print("Correct! You got it in", attempts, "attempt(s).")
        guessed = True
        break
    elif guess > secret:
        print("Too high!")
    else:
        print("Too low!")

if not guessed:
    print("Out of attempts! The number was", secret)`,
      rubric: [["Loop limited to 3 attempts (counter updated, no infinite loop)", 6], ["Guess read and converted to int inside the loop", 3], ["Correct if / elif / else comparison (too high / too low)", 5], ["break used on a correct guess, showing the attempt number", 5], ["\"Out of attempts\" message only when not guessed (flag or equivalent)", 4], ["Indentation and output formatting correct", 2]] }
  ]
},

/* ------------------------------------------------------------------ S8 */
8: {
  title: "Functions & Modular Programming",
  topics: ["What functions are & why we use them", "def and calling", "Parameters & arguments", "Default parameters & named arguments", "return vs print", "None", "Local vs global scope", "Functions in flowcharts"],
  mcq: [
    { q: "Which keyword is used to define a function in Python?", o: ["function", "def", "func", "define"], a: 1, e: "Function definitions start with `def`." },
    { q: "What happens when Python reaches a `def` block?", o: ["It runs the function immediately", "It stores the function; the body runs only when the function is called", "It raises an error unless the function returns a value", "It prints the function name"], a: 1, e: "Defining a function does not run it; you must call it." },
    { q: "What does `greet()` print?", code: `def greet(name="Student"):
    print("Hello,", name, "!")

greet()`, o: ["Hello, !", "Hello, Student !", "Hello, name !", "An error"], a: 1, e: "When no argument is supplied, the default value \"Student\" is used." },
    { q: "What does a function return if it has no `return` statement?", o: ["0", "An empty string", "None", "An error"], a: 2, e: "A function without return produces None." },
    { q: "In the call `add_numbers(b=7, a=4)`, what value does parameter `a` receive?", o: ["7", "4", "11", "An error"], a: 1, e: "Named (keyword) arguments are matched by name, not by position." },
    { q: "What is printed?", code: `def square(x):
    return x * x

print(square(4) + 1)`, o: ["16", "17", "9", "25"], a: 1, e: "square(4) returns 16; 16 + 1 = 17." },
    { q: "Trying to use a variable created inside a function from outside that function causes…", o: ["TypeError", "NameError", "ValueError", "No error"], a: 1, e: "Local variables only exist inside their function." },
    { q: "What is printed?", code: `total = 30

def show():
    total = 10

show()
print(total)`, o: ["10", "30", "40", "None"], a: 1, e: "The `total = 10` inside the function creates a separate local variable; the global total is still 30." },
    { q: "What happens if you call a function on a line ABOVE its `def`?", o: ["It works normally", "NameError: the function is not defined yet", "The function runs twice", "SyntaxError"], a: 1, e: "A function must be defined before the line where it is called." },
    { q: "In `def add(a, b):`, what are `a` and `b` called?", o: ["Arguments", "Parameters", "Return values", "Global variables"], a: 1, e: "Names in the definition are parameters; values passed in a call are arguments." },
    { q: "Which of these is a benefit of using functions?", o: ["They make programs run without memory", "Write logic once and reuse it many times", "They remove the need for variables", "They prevent all errors"], a: 1, e: "Reusability, readability, modularity and easier debugging." },
    { q: "What is the complete output?", code: `def show(x):
    print(x * 2)

result = show(5)
print(result)`, o: ["10 then 10", "10 then None", "None then 10", "10 only"], a: 1, e: "show() prints 10 but returns nothing, so result is None." },
    { q: "Using `celsius_to_fahrenheit(c)` with the formula `c * 9 / 5 + 32`, what does `celsius_to_fahrenheit(0)` return?", o: ["0", "32", "32.0", "-32.0"], a: 2, e: "0 * 9 / 5 is 0.0 (division gives a float), and 0.0 + 32 = 32.0." },
    { q: "Which of these is NOT a built-in Python function?", o: ["`print()`", "`len()`", "`input()`", "`calculate_bmi()`"], a: 3, e: "calculate_bmi() would have to be written by you with def." },
    { q: "In a flowchart, how is a call to a function (a \"predefined process\") usually drawn?", o: ["A diamond", "An oval", "A rectangle with double side-lines", "A parallelogram"], a: 2, e: "It represents a sub-process that is defined in detail elsewhere." }
  ],
  structured: [
    { q: "Function fundamentals", parts: [
      { q: "Define a function and explain it using the kitchen appliance (blender) analogy.", m: 2, ans: "A function is a named, reusable block of code that performs a specific task and runs when called (1).\nLike a blender: it takes inputs (ingredients/parameters), does a specific job, and gives an output (smoothie/return value), without you needing to know how it works inside (1)." },
      { q: "State FOUR benefits of using functions.", m: 4, ans: "1 mark each: reusability (write once, use many times); readability (a well-named function explains itself); modularity (break big problems into small pieces); easier debugging (you know which function to check)." },
      { q: "Explain the difference between a parameter and an argument, and explain what a default parameter is. Use an example.", m: 4, ans: "Parameter: the variable name in the function definition, e.g. `name` in `def greet(name):` (1).\nArgument: the actual value passed when calling, e.g. \"Dilani\" in `greet(\"Dilani\")` (1).\nDefault parameter: a fallback value used when no argument is given (1), e.g. `def greet(name=\"Student\"):`, so `greet()` uses \"Student\" (1)." }
    ]},
    { q: "print vs return", code: `def area_a(l, w):
    print(l * w)

def area_b(l, w):
    return l * w

x = area_a(3, 4)
y = area_b(3, 4)
print(x, y)`, codeLabel: "areas.py", parts: [
      { q: "Write down the exact output of the program.", m: 4, ans: "12 (printed inside area_a) (2)\nNone 12 (2)" },
      { q: "Explain why `x` has the value `None`.", m: 3, ans: "area_a only prints the value (1); it has no return statement (1), so the function returns None, which is stored in x (1)." },
      { q: "Which function is more reusable? Justify your answer.", m: 3, ans: "area_b (1): it returns the value, so the result can be stored, used in further calculations or printed in any format (1). area_a can only display the value and cannot be reused in calculations (1)." }
    ]},
    { q: "Variable scope", code: `count = 5

def update():
    count = 100
    message = "updated"
    print("Inside:", count)

update()
print("Outside:", count)
print(message)`, codeLabel: "scope.py", parts: [
      { q: "What do the first two print statements display?", m: 3, ans: "Inside: 100 (1.5)\nOutside: 5 (1.5)" },
      { q: "What happens on the last line? Explain why.", m: 3, ans: "NameError (1). message is a local variable (1) that only exists while update() is running; it does not exist outside the function (1)." },
      { q: "Explain local and global scope, and state the recommended practice for sharing data with functions.", m: 4, ans: "Local: created inside a function; exists only inside it (1).\nGlobal: created outside all functions; can be read from inside functions but not directly changed (1).\nBest practice: pass values in using parameters (1) and get results out using return, rather than relying on globals (1)." }
    ]}
  ],
  practical: [
    { title: "Shop Total Function", m: 15,
      task: "Write a function `calculate_total(price, quantity, discount=0)` that returns the total cost after applying a percentage discount. Then call it three times.",
      req: ["Formula: total = price × quantity × (1 − discount / 100).", "The function must RETURN the total (not print it).", "Call 1: price 250, quantity 4, no discount (use the default).", "Call 2: price 250, quantity 4, discount 10.", "Call 3: use named arguments (e.g. quantity=2, price=1500, discount=5)."],
      sample: "Total without discount: 1000.0\nTotal with 10% discount: 900.0\nTotal (named arguments): 2850.0",
      solution: `def calculate_total(price, quantity, discount=0):
    total = price * quantity * (1 - discount / 100)
    return total

print("Total without discount:", calculate_total(250, 4))
print("Total with 10% discount:", calculate_total(250, 4, 10))
print("Total (named arguments):", calculate_total(quantity=2, price=1500, discount=5))`,
      rubric: [["Function defined with def, three parameters and a colon", 3], ["Default parameter discount=0", 3], ["Correct formula, value returned with return", 4], ["Three correct calls, including the default and named arguments", 4], ["Results printed clearly", 1]] },
    { title: "Student Report with Functions", m: 25,
      task: "Write a modular program that prints a report for a student using three functions.",
      req: ["`average(marks)`: takes a list of marks and RETURNS the average (use a loop or sum()/len()).", "`get_grade(avg)`: RETURNS \"A\" (≥ 75), \"B\" (≥ 65), \"C\" (≥ 50) or \"F\".", "`print_report(name, marks)`: calls the other two functions and prints the name, marks, average (2 decimal places) and grade.", "Call print_report() for two students: Amali [78, 85, 69, 92] and Ruwan [55, 48, 62, 40].", "No global variables may be used inside the functions."],
      sample: "Student: Amali\nMarks: [78, 85, 69, 92]\nAverage: 81.0\nGrade: A\n--------------------\nStudent: Ruwan\nMarks: [55, 48, 62, 40]\nAverage: 51.25\nGrade: C\n--------------------",
      solution: `def average(marks):
    total = 0
    for m in marks:
        total = total + m
    return total / len(marks)


def get_grade(avg):
    if avg >= 75:
        return "A"
    elif avg >= 65:
        return "B"
    elif avg >= 50:
        return "C"
    else:
        return "F"


def print_report(name, marks):
    avg = average(marks)
    grade = get_grade(avg)
    print("Student:", name)
    print("Marks:", marks)
    print("Average:", round(avg, 2))
    print("Grade:", grade)
    print("-" * 20)


print_report("Amali", [78, 85, 69, 92])
print_report("Ruwan", [55, 48, 62, 40])`,
      rubric: [["average() correctly returns the average of a list", 5], ["get_grade() returns the correct grade (conditions in the correct order)", 6], ["print_report() calls both functions and uses their return values", 6], ["Output: name, marks, rounded average and grade", 4], ["Two correct calls; data passed through parameters (no globals)", 4]] }
  ]
},

/* ------------------------------------------------------------------ S9 */
9: {
  title: "Algorithm Design & Mini-Project",
  topics: ["What an algorithm is", "Algorithm characteristics", "Algorithm vs flowchart vs pseudocode vs code", "Problem-solving cycle", "Design strategies", "Full-cycle examples (largest of 3, sum of evens, factorial)", "Menu-driven programs", "Pair programming"],
  mcq: [
    { q: "What is an algorithm?", o: ["A Python keyword", "A clear, step-by-step, ordered procedure for solving a problem", "A type of computer hardware", "A list of error messages"], a: 1, e: "Every flowchart you have drawn has an algorithm behind it." },
    { q: "Which algorithm characteristic means \"it must eventually stop\"?", o: ["Clear", "Effective", "Finite", "Definite"], a: 2, e: "A finite algorithm does not run forever." },
    { q: "Which characteristic means \"each step is unambiguous, with no room for confusion\"?", o: ["Clear", "Finite", "Has output", "Effective"], a: 0, e: "Clear: each step can only be understood one way." },
    { q: "Which characteristic means \"each step must be something that can actually be carried out\"?", o: ["Definite", "Effective", "Finite", "Clear"], a: 1, e: "Effective steps are possible to perform." },
    { q: "What is pseudocode?", o: ["Code that contains errors", "Plain-language steps that bridge the flowchart and real code", "A diagram made of shapes and arrows", "Machine code"], a: 1, e: "Pseudocode is structured plain language, more formal than speech but not real syntax." },
    { q: "What is the correct order of the problem-solving cycle?", o: ["Code → Test → Plan → Flowchart", "Understand → Plan → Flowchart → Algorithm → Code → Test → Debug", "Flowchart → Understand → Code → Debug → Test", "Plan → Code → Understand → Test"], a: 1, e: "This is the cycle used throughout the module." },
    { q: "In the problem-solving cycle, which stage comes straight after Test?", o: ["Plan", "Understand", "Debug", "Flowchart"], a: 2, e: "Testing finds problems; debugging fixes them." },
    { q: "What does `factorial(5)` return?", code: `def factorial(n):
    result = 1
    for i in range(1, n + 1):
        result = result * i
    return result`, o: ["15", "25", "120", "5"], a: 2, e: "5 × 4 × 3 × 2 × 1 = 120." },
    { q: "Using the same function, what does `factorial(0)` return?", o: ["0", "1", "An error", "None"], a: 1, e: "range(1, 1) is empty, so result stays 1, which matches the definition 0! = 1." },
    { q: "What is the sum of the even numbers from 1 to 10?", o: ["25", "30", "55", "20"], a: 1, e: "2 + 4 + 6 + 8 + 10 = 30." },
    { q: "Which Python line matches the pseudocode `IF a > b AND a > c THEN`?", o: ["`if a > b or a > c:`", "`if a > b and a > c:`", "`if a > b, a > c:`", "`while a > b and a > c:`"], a: 1, e: "AND → `and`, and an if line ends with a colon." },
    { q: "In pair programming, what does the \"navigator\" do?", o: ["Types all the code", "Reviews each line out loud and guides the logic while the driver types", "Runs the program only", "Works on a different project"], a: 1, e: "Driver types and navigator reviews; swap roles halfway." },
    { q: "In the menu-driven calculator, how does the `while True:` loop end?", o: ["It never ends", "When `break` runs after the user chooses Exit", "After 5 repetitions", "When an invalid choice is entered"], a: 1, e: "`while True` repeats until `break` is executed." },
    { q: "In the mini-project, what does `divide(10, 0)` return?", code: `def divide(a, b):
    if b == 0:
        return "Error: cannot divide by zero"
    return a / b`, o: ["0", "ZeroDivisionError", "\"Error: cannot divide by zero\"", "None"], a: 2, e: "The function checks for zero before dividing." },
    { q: "Which Python feature best supports the strategy \"break the problem into smaller sub-tasks\"?", o: ["Comments", "Functions", "The type() function", "Sets"], a: 1, e: "Each function handles one sub-task." }
  ],
  structured: [
    { q: "Algorithms", code: `1. Start
2. Set x = 1
3. Print x
4. Go to step 3`, codeLabel: "A student's \"algorithm\"", parts: [
      { q: "Define the term algorithm.", m: 1, ans: "A clear, step-by-step, ordered procedure for solving a problem or completing a task (1)." },
      { q: "List and briefly explain the FIVE characteristics of a good algorithm.", m: 5, ans: "1 mark each:\nClear: each step is unambiguous.\nDefinite: steps happen in a specific, well-defined order.\nFinite: it must eventually stop.\nEffective: each step can actually be carried out.\nHas output: produces at least one result." },
      { q: "Which characteristic does the student's algorithm above break? Explain, and rewrite it so it prints 1 to 5 and then stops.", m: 4, ans: "It is not finite (1): it prints 1 forever, because x never changes and there is no stop condition (1).\nCorrected (2):\n1. Start  2. Set x = 1  3. If x > 5 go to step 7  4. Print x  5. Set x = x + 1  6. Go to step 3  7. End" }
    ]},
    { q: "Representing solutions", parts: [
      { q: "Compare an algorithm, a flowchart, pseudocode and code (state the form and purpose of each).", m: 4, ans: "1 mark each:\nAlgorithm: concept/plan, the general idea of the ordered logical steps.\nFlowchart: diagram of shapes and arrows that visualises the logic.\nPseudocode: plain-language steps that bridge the flowchart and code.\nCode: Python syntax that the computer actually executes.\n(All four describe the same solution at different levels of formality.)" },
      { q: "Write pseudocode that reads a number N and prints \"Multiple of 5\" if N is divisible by 5, otherwise \"Not a multiple of 5\".", m: 3, ans: "START\nREAD n (1)\nIF n % 5 == 0 THEN PRINT \"Multiple of 5\" (1)\nELSE PRINT \"Not a multiple of 5\" (1)\nEND" },
      { q: "List the seven stages of the complete problem-solving cycle in order.", m: 3, ans: "Understand the problem → Plan the solution → Draw the flowchart → Write the algorithm/pseudocode → Write the code → Test → Debug (3 for all in order, 2 for one mistake, 1 for two mistakes)" }
    ]},
    { q: "Factorial and the mini-project", parts: [
      { q: "Trace `factorial(4)` (from the class example) by showing `i` and `result` for each pass of the loop.", m: 4, ans: "i=1 → result=1 (1)\ni=2 → result=2 (1)\ni=3 → result=6 (1)\ni=4 → result=24, returns 24 (1)" },
      { q: "Why does `result` start at 1 and not 0?", m: 2, ans: "It is a running product (1); starting at 0 would make every multiplication give 0 (1). (It also makes 0! = 1 correct.)" },
      { q: "Explain how the Menu-Driven Calculator handles (i) division by zero and (ii) an invalid menu choice.", m: 4, ans: "(i) divide() checks `if b == 0` (1) and returns an error message instead of dividing, so the program does not crash with ZeroDivisionError (1).\n(ii) The final `else` in the menu's if/elif chain prints \"Invalid choice, please try again.\" (1) and the while loop shows the menu again (1)." }
    ]}
  ],
  practical: [
    { title: "Full Cycle: Sum of Odd Numbers", m: 15,
      task: "Apply the full problem-solving cycle to this problem: read a number N and print the sum of all odd numbers from 1 to N.",
      req: ["Write your pseudocode as comments at the top of the program.", "Use a loop and the modulo operator (or a range step).", "Test with N = 10 (expected 25) and N = 7 (expected 16)."],
      sample: "Enter n: 10\nSum of odd numbers: 25",
      solution: `# Pseudocode:
# START
# READ n
# SET total = 0
# FOR i FROM 1 TO n
#     IF i % 2 != 0 THEN total = total + i
# PRINT total
# END

n = int(input("Enter n: "))
total = 0
for i in range(1, n + 1):
    if i % 2 != 0:
        total = total + i
print("Sum of odd numbers:", total)`,
      rubric: [["Pseudocode included as comments and matches the code", 4], ["Total initialised before the loop", 2], ["Loop covers 1 to N inclusive (range(1, n + 1))", 3], ["Odd test correct (i % 2 != 0) or range step of 2", 3], ["Correct results for the test values", 3]] },
    { title: "Menu-Driven Converter", m: 25,
      task: "Build a menu-driven program, like the class calculator project, that repeats until the user chooses Exit.",
      req: ["Menu: 1. Celsius to Fahrenheit  2. Fahrenheit to Celsius  3. Factorial  4. Exit", "Write a separate function for each operation: `c_to_f(c)`, `f_to_c(f)` (formula: (f − 32) × 5 / 9) and `factorial(n)`. Each must return its result.", "Use `while True` with `break` for Exit.", "Print \"Invalid choice, please try again.\" for any other input.", "Round temperature results to 2 decimal places."],
      sample: "1. C to F  2. F to C  3. Factorial  4. Exit\nChoose an option: 1\nEnter Celsius: 30\nResult: 86.0\n1. C to F  2. F to C  3. Factorial  4. Exit\nChoose an option: 3\nEnter a whole number: 5\nResult: 120\n1. C to F  2. F to C  3. Factorial  4. Exit\nChoose an option: 9\nInvalid choice, please try again.\n1. C to F  2. F to C  3. Factorial  4. Exit\nChoose an option: 4\nGoodbye!",
      solution: `def c_to_f(c):
    return c * 9 / 5 + 32


def f_to_c(f):
    return (f - 32) * 5 / 9


def factorial(n):
    result = 1
    for i in range(1, n + 1):
        result = result * i
    return result


while True:
    print("1. C to F  2. F to C  3. Factorial  4. Exit")
    choice = input("Choose an option: ")
    if choice == "4":
        print("Goodbye!")
        break
    elif choice == "1":
        c = float(input("Enter Celsius: "))
        print("Result:", round(c_to_f(c), 2))
    elif choice == "2":
        f = float(input("Enter Fahrenheit: "))
        print("Result:", round(f_to_c(f), 2))
    elif choice == "3":
        n = int(input("Enter a whole number: "))
        print("Result:", factorial(n))
    else:
        print("Invalid choice, please try again.")`,
      rubric: [["Three functions defined, each returning its result", 7], ["Correct formulas and factorial loop", 4], ["while True loop shows the menu repeatedly", 4], ["if / elif chain calls the correct function for each choice", 5], ["Exit uses break; invalid choices handled", 3], ["Temperature results rounded; clear output", 2]] }
  ]
},

/* ------------------------------------------------------------------ S10 */
10: {
  title: "Revision & Final Assessment (All Sessions)",
  topics: ["Programming fundamentals & flowcharts", "print, comments, errors", "Variables, types, input", "Operators & precedence", "Lists, tuples, sets", "if / elif / else", "while & for loops", "Functions & scope", "Algorithms & the problem-solving cycle"],
  mcq: [
    { q: "Which flowchart symbol represents a decision?", o: ["Oval", "Parallelogram", "Rectangle", "Diamond"], a: 3, e: "Diamond → Yes/No decision → `if` in Python." },
    { q: "What does `print(type(7 / 7))` display?", o: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"], a: 1, e: "The / operator always returns a float (1.0)." },
    { q: "What is the value of `15 % 4`?", o: ["3.75", "3", "4", "11"], a: 1, e: "15 = 4 × 3 + 3, so the remainder is 3." },
    { q: "What is the value of `10 // 3 + 2 ** 2`?", o: ["7", "7.33", "25", "5"], a: 0, e: "2 ** 2 = 4 first; 10 // 3 = 3; 3 + 4 = 7." },
    { q: "What is printed?", code: `my_list = [1, 2, 3]
my_list.append(4)
print(my_list[0], my_list[-1])`, o: ["1 3", "1 4", "0 4", "4 1"], a: 1, e: "append adds 4 to the end; [0] is the first item and [-1] the last." },
    { q: "Which data structure is immutable (cannot be changed after creation)?", o: ["List", "Set", "Tuple", "All of them"], a: 2, e: "Tuples are ordered and immutable." },
    { q: "What is `len({1, 2, 2, 3, 3, 3})`?", o: ["6", "3", "1", "4"], a: 1, e: "A set keeps only unique values: {1, 2, 3}." },
    { q: "What is printed when `n = -5`?", code: `if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")`, o: ["Positive", "Negative", "Zero", "Negative and Zero"], a: 1, e: "-5 > 0 is False; -5 < 0 is True." },
    { q: "Which values does `range(0, 10, 3)` produce?", o: ["0, 3, 6, 9", "3, 6, 9", "0, 3, 6", "0, 3, 6, 9, 12"], a: 0, e: "Start 0, step 3, stop before 10." },
    { q: "Which lines must end with a colon `:`?", o: ["Only if lines", "Only def lines", "if, elif, else, for, while and def lines", "Every line of a program"], a: 2, e: "Every line that starts a block ends with a colon." },
    { q: "What does `print(calculate(10, 5, \"multiply\"))` display, using the calculate() function from the revision session?", code: `def calculate(a, b, operation):
    if operation == "add":
        return a + b
    elif operation == "subtract":
        return a - b
    elif operation == "multiply":
        return a * b
    elif operation == "divide":
        if b == 0:
            return "Error: cannot divide by zero"
        return a / b`, o: ["15", "50", "2.0", "None"], a: 1, e: "operation is \"multiply\", so it returns 10 × 5 = 50." },
    { q: "Which line correctly fixes the TypeError in `\"Age: \" + 20`?", o: ["`\"Age: \" + int(20)`", "`\"Age: \" + str(20)`", "`\"Age: \" + float(20)`", "`int(\"Age: \") + 20`"], a: 1, e: "Convert the number to a string before joining strings." },
    { q: "How do you prevent a while loop from running forever?", o: ["Add more print() statements", "Make sure something inside the loop eventually makes the condition False", "Use a tuple", "Indent it with tabs"], a: 1, e: "Update the loop variable, or use break." },
    { q: "In the problem-solving cycle, which step comes immediately after drawing the flowchart?", o: ["Write the code", "Write the algorithm / pseudocode", "Test", "Understand the problem"], a: 1, e: "Understand → Plan → Flowchart → Algorithm/Pseudocode → Code → Test → Debug." },
    { q: "What is printed?", code: `numbers = [4, 8, 15, 16]
total = 0
for value in numbers:
    if value % 2 == 0:
        total = total + value
print(total)`, o: ["43", "28", "12", "15"], a: 1, e: "Only the even values are added: 4 + 8 + 16 = 28." }
  ],
  structured: [
    { q: "Fundamentals and flowchart reading", code: `            ( Start )
                │
          ▱ Read N
                │
     ▭ count = 0, i = 1
                │
┌──▶ ◇ i <= N ? ──No──▶ ▱ Print count ──▶ ( End )
│          │Yes
│   ◇ i % 3 == 0 ? ──Yes──▶ ▭ count = count + 1
│          │No                    │
│          ◀──────────────────────┘
│   ▭ i = i + 1
│          │
└──────────┘`, codeLabel: "Flowchart", parts: [
      { q: "Explain the Input → Processing → Output model, using the flowchart above to give an example of each stage.", m: 3, ans: "Input: data enters the program, e.g. ▱ Read N (1).\nProcessing: calculations/decisions, e.g. the loop checking i % 3 and updating count (1).\nOutput: the result is shown, e.g. ▱ Print count (1)." },
      { q: "State what the flowchart calculates, and give its output when N = 10 and when N = 2.", m: 4, ans: "It counts how many numbers from 1 to N are multiples of 3 (2).\nN = 10 → 3 (3, 6 and 9) (1)\nN = 2 → 0 (1)" },
      { q: "Translate the flowchart into Python code.", m: 3, ans: "`n = int(input(\"Enter N: \"))`\n`count = 0`\n`i = 1`\n`while i <= n:`\n`    if i % 3 == 0:`\n`        count = count + 1`\n`    i = i + 1`\n`print(count)`\n(Loop 1, decision 1, update and output 1. A for loop with range(1, n + 1) is also accepted.)" }
    ]},
    { q: "Errors and their fixes", parts: [
      { q: "For each line of code, name the error it causes and write a fix (2 marks each):\n(i) `print(\"Total: \" + 5)`\n(ii) `if x > 5` (followed by an indented line)\n(iii) `result = 10 / 0`\n(iv) `names = [\"A\", \"B\", \"C\"]` then `print(names[5])`\n(v) `age = int(\"abc\")`", m: 10, ans: "(i) TypeError: cannot join a str and an int → `print(\"Total: \" + str(5))` (2)\n(ii) SyntaxError: missing colon → `if x > 5:` (2)\n(iii) ZeroDivisionError → check the divisor first: `if b != 0:` before dividing (2)\n(iv) IndexError: the list only has indexes 0–2 → use a valid index such as `names[2]` or `names[-1]` (2)\n(v) ValueError: \"abc\" is not a number → convert only numeric text, e.g. `int(\"25\")` (2)" }
    ]},
    { q: "Functions, lists and loops together", code: `def count_passes(marks, pass_mark=50):
    passes = 0
    for m in marks:
        if m >= pass_mark:
            passes = passes + 1
    return passes

results = [72, 45, 50, 38, 91]
print(count_passes(results))
print(count_passes(results, 75))`, codeLabel: "passes.py", parts: [
      { q: "Write the exact output of the program, explaining each value.", m: 4, ans: "3 (1): 72, 50 and 91 are ≥ 50 (1)\n1 (1): only 91 is ≥ 75 (1)" },
      { q: "Explain the role of `pass_mark=50` in the function definition.", m: 2, ans: "It is a default parameter (1): when no pass mark is supplied, 50 is used; the second call overrides it with 75 (1)." },
      { q: "From the program, name one parameter, one local variable and one global variable.", m: 2, ans: "Parameter: marks or pass_mark. Local: passes (or m). Global: results. (2 for all three, 1 for two)" },
      { q: "Write one extra line that prints the percentage of students who passed with the default pass mark.", m: 2, ans: "`print(count_passes(results) / len(results) * 100)` → 60.0 (function call and len 1, correct percentage formula 1)" }
    ]}
  ],
  practical: [
    { title: "Largest Value in a List (No max())", m: 15,
      task: "Given the list `temperatures = [31.5, 28.0, 34.2, 29.8, 33.1]`, write a program that uses a loop to find the highest temperature and the day (position) it occurred on, WITHOUT using max().",
      req: ["Start with the first item as the current highest.", "Use a loop to compare every value.", "Track the position of the highest value (day 1 = first item).", "Print both the highest value and its day number."],
      sample: "Highest temperature: 34.2\nRecorded on day: 3",
      solution: `temperatures = [31.5, 28.0, 34.2, 29.8, 33.1]

highest = temperatures[0]
day = 1
for i in range(len(temperatures)):
    if temperatures[i] > highest:
        highest = temperatures[i]
        day = i + 1

print("Highest temperature:", highest)
print("Recorded on day:", day)`,
      rubric: [["Highest initialised from the first list item", 3], ["Loop visits every item", 3], ["Correct comparison that updates highest", 4], ["Position tracked correctly (index + 1)", 3], ["max() not used; clear output", 2]] },
    { title: "Student Results Manager (Capstone)", m: 25,
      task: "Build a menu-driven Student Results Manager that brings together variables, lists, conditionals, loops and functions.",
      req: ["Store marks in a list that starts empty.", "Menu: 1. Add mark  2. Show all marks  3. Show statistics  4. Exit (repeat until Exit).", "Option 1: read a mark; only add it if it is between 0 and 100, otherwise print \"Invalid mark\".", "Option 2: print each mark on its own line together with its grade, using a function `get_grade(mark)` that returns A / B / C / F (75 / 65 / 50).", "Option 3: print the number of marks, the average (2 decimal places) and the highest, using a function `get_average(marks)`. If the list is empty, print \"No marks entered yet\".", "Handle invalid menu choices."],
      sample: "1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 1\nEnter mark: 82\nMark added.\n1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 1\nEnter mark: 150\nInvalid mark\n1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 1\nEnter mark: 47\nMark added.\n1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 2\n82.0 - A\n47.0 - F\n1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 3\nCount: 2\nAverage: 64.5\nHighest: 82.0\n1. Add mark  2. Show all marks  3. Show statistics  4. Exit\nChoose: 4\nGoodbye!",
      solution: `def get_grade(mark):
    if mark >= 75:
        return "A"
    elif mark >= 65:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"


def get_average(marks):
    return sum(marks) / len(marks)


marks = []

while True:
    print("1. Add mark  2. Show all marks  3. Show statistics  4. Exit")
    choice = input("Choose: ")

    if choice == "1":
        mark = float(input("Enter mark: "))
        if mark >= 0 and mark <= 100:
            marks.append(mark)
            print("Mark added.")
        else:
            print("Invalid mark")
    elif choice == "2":
        for m in marks:
            print(m, "-", get_grade(m))
    elif choice == "3":
        if len(marks) == 0:
            print("No marks entered yet")
        else:
            print("Count:", len(marks))
            print("Average:", round(get_average(marks), 2))
            print("Highest:", max(marks))
    elif choice == "4":
        print("Goodbye!")
        break
    else:
        print("Invalid choice, please try again.")`,
      rubric: [["Empty list created and marks appended", 3], ["Menu loop with while True and break on Exit", 4], ["Mark validation (0–100) using and / or", 4], ["get_grade() function returns the correct grade; used when listing", 5], ["get_average() function; statistics with empty-list check", 5], ["Invalid menu choice handled; tidy output", 4]] }
  ]
}
};
