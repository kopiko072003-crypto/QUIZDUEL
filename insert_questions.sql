-- ============================================================
-- CS QUIZ QUESTIONS - Run this in Supabase SQL Editor
-- ============================================================

-- Step 1: Add new columns if they don't exist
ALTER TABLE questions ADD COLUMN IF NOT EXISTS year TEXT DEFAULT '1st';
ALTER TABLE questions ADD COLUMN IF NOT EXISTS difficulty TEXT DEFAULT 'medium';

-- Step 2: Clear existing questions
DELETE FROM questions;

-- Step 3: Insert all CS questions (220+ questions)
-- ============================================
-- 1ST YEAR - Introduction to Computing
-- ============================================

INSERT INTO questions (question_text, choices, correct_answer, category, year, difficulty) VALUES
-- Computer Fundamentals
('What is the main function of the CPU?', '["To store data permanently", "To process instructions and data", "To display graphics", "To connect to the internet"]', 1, 'computer-fundamentals', '1st', 'easy'),
('Which component is considered the "brain" of the computer?', '["RAM", "CPU", "Hard Drive", "Motherboard"]', 1, 'computer-fundamentals', '1st', 'easy'),
('What does RAM stand for?', '["Random Access Memory", "Read Only Memory", "Rapid Access Module", "Random Allocation Memory"]', 0, 'computer-fundamentals', '1st', 'easy'),
('Which of the following is an input device?', '["Monitor", "Printer", "Keyboard", "Speaker"]', 2, 'computer-fundamentals', '1st', 'easy'),
('What is the function of an operating system?', '["Create documents", "Manage hardware and software resources", "Connect to networks", "Process data"]', 1, 'computer-fundamentals', '1st', 'easy'),
('Which unit measures the speed of a processor?', '["Megabyte", "Gigahertz", "Megapixels", "Volts"]', 1, 'computer-fundamentals', '1st', 'easy'),
('What is binary code composed of?', '["Letters and numbers", "0 and 1", "Images and sounds", "Colors and shapes"]', 1, 'computer-fundamentals', '1st', 'easy'),
('Which storage device has the largest capacity?', '["Floppy disk", "USB flash drive", "Hard disk", "CD-ROM"]', 2, 'computer-fundamentals', '1st', 'easy'),
('What is software?', '["Physical parts of a computer", "Programs that run on a computer", "The casing of the computer", "Power supply unit"]', 1, 'computer-fundamentals', '1st', 'easy'),
('Which port is commonly used to connect a mouse?', '["USB", "HDMI", "VGA", "Ethernet"]', 0, 'computer-fundamentals', '1st', 'easy'),
('What does GUI stand for?', '["Graphical User Interface", "General User Interface", "Graphic Utility Input", "Global User Integration"]', 0, 'computer-fundamentals', '1st', 'easy'),
('Which memory is volatile?', '["ROM", "Hard Drive", "RAM", "SSD"]', 2, 'computer-fundamentals', '1st', 'easy'),
('What is a byte?', '["4 bits", "8 bits", "16 bits", "32 bits"]', 1, 'computer-fundamentals', '1st', 'easy'),
('Which device converts digital signals to analog for display?', '["CPU", "GPU", "RAM", "PSU"]', 1, 'computer-fundamentals', '1st', 'medium'),
('What is the main board of a computer called?', '["CPU", "RAM", "Motherboard", "Hard Drive"]', 2, 'computer-fundamentals', '1st', 'easy'),

-- Programming Basics
('What is a variable in programming?', '["A fixed value", "A container for storing data", "A function", "A loop"]', 1, 'programming-basics', '1st', 'easy'),
('Which operator is used for assignment in most programming languages?', '["==", "=", "+=", ":="]', 1, 'programming-basics', '1st', 'easy'),
('What is a function in programming?', '["A type of loop", "A reusable block of code", "A variable", "A data type"]', 1, 'programming-basics', '1st', 'easy'),
('Which loop executes at least once?', '["for loop", "while loop", "do-while loop", "foreach loop"]', 2, 'programming-basics', '1st', 'medium'),
('What is an array?', '["A single value", "A collection of values", "A function", "An operator"]', 1, 'programming-basics', '1st', 'easy'),
('What is the correct syntax for a comment in Python?', '["// comment", "/* comment */", "# comment", "-- comment"]', 2, 'programming-basics', '1st', 'easy'),
('What is an algorithm?', '["A programming language", "A step-by-step procedure", "A data type", "An operating system"]', 1, 'programming-basics', '1st', 'easy'),
('Which data type holds decimal numbers?', '["int", "char", "float", "boolean"]', 2, 'programming-basics', '1st', 'easy'),
('What is debugging?', '["Writing code", "Finding and fixing errors", "Running a program", "Compiling code"]', 1, 'programming-basics', '1st', 'easy'),
('What is the output of 5 + 3 * 2 in programming?', '["16", "11", "13", "10"]', 1, 'programming-basics', '1st', 'medium'),
('What is a conditional statement?', '["A loop structure", "A decision-making structure", "A data type", "A function call"]', 1, 'programming-basics', '1st', 'easy'),
('Which keyword is used to define a function in Python?', '["function", "def", "func", "define"]', 1, 'programming-basics', '1st', 'easy'),
('What is pseudocode?', '["A programming language", "English-like description of an algorithm", "A data structure", "An error message"]', 1, 'programming-basics', '1st', 'easy'),
('What is a flowchart used for?', '["Writing programs", "Visualizing algorithms", "Storing data", "Compiling code"]', 1, 'programming-basics', '1st', 'easy'),
('What does IDE stand for?', '["Internet Development Environment", "Integrated Development Environment", "Internal Data Exchange", "Independent Development Engine"]', 1, 'programming-basics', '1st', 'easy'),

-- Mathematics
('What is the derivative of x²?', '["x", "2x", "2", "x²"]', 1, 'mathematics', '1st', 'medium'),
('What is the value of π (pi) approximately?', '["3.14", "3.41", "2.14", "4.13"]', 0, 'mathematics', '1st', 'easy'),
('Solve: log₂(8) = ?', '["2", "3", "4", "5"]', 1, 'mathematics', '1st', 'medium'),
('What is the integral of 2x dx?', '["x² + C", "2x² + C", "x + C", "2 + C"]', 0, 'mathematics', '1st', 'medium'),
('What is the determinant of a 2x2 matrix [[a,b],[c,d]]?', '["ad + bc", "ad - bc", "ac - bd", "ac + bd"]', 1, 'mathematics', '1st', 'medium'),
('What is sin(90°)?', '["0", "1", "-1", "0.5"]', 1, 'mathematics', '1st', 'easy'),
('Simplify: (x³)(x⁴)', '["x⁷", "x¹²", "x", "x⁵"]', 0, 'mathematics', '1st', 'easy'),
('What is the slope of the line y = 3x + 5?', '["3", "5", "8", "0"]', 0, 'mathematics', '1st', 'easy'),
('What is eˣ derivative?', '["eˣ", "xeˣ", "eˣ⁺¹", "eˣ⁻¹"]', 0, 'mathematics', '1st', 'medium'),
('What is the limit of (x²-1)/(x-1) as x approaches 1?', '["0", "1", "2", "Undefined"]', 2, 'mathematics', '1st', 'medium'),
('What is the inverse of a 2x2 matrix?', '["Swap diagonal elements", "Divide by determinant", "Negate off-diagonal", "All of the above"]', 1, 'mathematics', '1st', 'hard'),
('What is the Maclaurin series expansion of eˣ?', '["Σxⁿ/n!", "Σn!/xⁿ", "Σ(-1)ⁿx²ⁿ/(2n)!", "Σx²ⁿ/n!"]', 0, 'mathematics', '1st', 'hard');

-- ============================================
-- 2ND YEAR - Core CS Subjects
-- ============================================

INSERT INTO questions (question_text, choices, correct_answer, category, year, difficulty) VALUES
-- Data Structures
('What is the time complexity of accessing an element in an array by index?', '["O(1)", "O(n)", "O(log n)", "O(n²)"]', 0, 'data-structures', '2nd', 'easy'),
('Which data structure follows LIFO (Last In First Out)?', '["Queue", "Stack", "Array", "Linked List"]', 1, 'data-structures', '2nd', 'easy'),
('What is the time complexity of searching in a binary search tree?', '["O(1)", "O(n)", "O(log n)", "O(n log n)"]', 2, 'data-structures', '2nd', 'medium'),
('Which data structure is best for BFS traversal?', '["Stack", "Queue", "Array", "Tree"]', 1, 'data-structures', '2nd', 'medium'),
('What is a linked list?', '["Contiguous memory allocation", "Nodes connected by pointers", "Fixed-size array", "Hash table"]', 1, 'data-structures', '2nd', 'easy'),
('Which tree is self-balancing?', '["Binary Tree", "AVL Tree", "Decision Tree", "Parse Tree"]', 1, 'data-structures', '2nd', 'medium'),
('What is the maximum number of nodes at level k in a binary tree?', '["k", "2k", "2ᵏ", "k²"]', 2, 'data-structures', '2nd', 'medium'),
('Which data structure is used in recursion?', '["Queue", "Stack", "Array", "Heap"]', 1, 'data-structures', '2nd', 'easy'),
('What is a hash table?', '["Sorted array", "Key-value pair storage", "Linked list", "Binary tree"]', 1, 'data-structures', '2nd', 'easy'),
('What is the worst-case time complexity of quick sort?', '["O(n)", "O(n log n)", "O(n²)", "O(log n)"]', 2, 'data-structures', '2nd', 'medium'),
('Which traversal visits root first in a binary tree?', '["Inorder", "Preorder", "Postorder", "Level order"]', 1, 'data-structures', '2nd', 'medium'),
('What is a min-heap?', '["Parent is smaller than children", "Parent is larger than children", "All elements equal", "Random arrangement"]', 0, 'data-structures', '2nd', 'easy'),
('What is the space complexity of merge sort?', '["O(1)", "O(n)", "O(log n)", "O(n²)"]', 1, 'data-structures', '2nd', 'medium'),
('What is a deque?', '["Double-ended queue", "Data encryption", "Dynamic array", "Decision tree"]', 0, 'data-structures', '2nd', 'medium'),
('Which sorting algorithm is stable?', '["Quick sort", "Heap sort", "Merge sort", "Selection sort"]', 2, 'data-structures', '2nd', 'medium'),

-- Algorithms
('What is the time complexity of binary search?', '["O(n)", "O(log n)", "O(n log n)", "O(1)"]', 1, 'algorithms', '2nd', 'easy'),
('Which algorithm uses divide and conquer?', '["Linear search", "Binary search", "Bubble sort", "Sequential search"]', 1, 'algorithms', '2nd', 'easy'),
('What is Dijkstra''s algorithm used for?', '["Sorting", "Shortest path", "Graph coloring", "String matching"]', 1, 'algorithms', '2nd', 'medium'),
('Which algorithm finds minimum spanning tree?', '["Bellman-Ford", "Kruskal''s", "Floyd-Warshall", "A*"]', 1, 'algorithms', '2nd', 'medium'),
('What is dynamic programming mainly used for?', '["Sorting", "Optimization with overlapping subproblems", "Searching", "Graph traversal"]', 1, 'algorithms', '2nd', 'medium'),
('Which is NOT a comparison-based sorting algorithm?', '["Quick sort", "Merge sort", "Counting sort", "Heap sort"]', 2, 'algorithms', '2nd', 'medium'),
('What is the time complexity of BFS on a graph?', '["O(V)", "O(E)", "O(V + E)", "O(V²)"]', 2, 'algorithms', '2nd', 'medium'),
('Which algorithm uses greedy approach?', '["Dijkstra''s", "Bellman-Ford", "Floyd-Warshall", "All of the above"]', 0, 'algorithms', '2nd', 'medium'),
('What is the time complexity of depth-first search?', '["O(V)", "O(E)", "O(V + E)", "O(V * E)"]', 2, 'algorithms', '2nd', 'medium'),
('Which algorithm is used for string matching?', '["KMP", "Dijkstra", "Kruskal", "Prim"]', 0, 'algorithms', '2nd', 'medium'),
('What is memoization?', '["Sorting technique", "Caching computed results", "Memory allocation", "Compression"]', 1, 'algorithms', '2nd', 'medium'),
('Which algorithm finds strongly connected components?', '["Kruskal", "Tarjan''s", "Dijkstra", "Bellman-Ford"]', 1, 'algorithms', '2nd', 'hard'),
('What is the time complexity of insertion sort in worst case?', '["O(n)", "O(n log n)", "O(n²)", "O(log n)"]', 2, 'algorithms', '2nd', 'medium'),
('Which algorithm uses backtracking?', '["N-Queens", "Kruskal", "Dijkstra", "Binary search"]', 0, 'algorithms', '2nd', 'medium'),
('What is Big O notation used for?', '["Memory measurement", "Time complexity analysis", "Space complexity", "Network speed"]', 1, 'algorithms', '2nd', 'easy'),

-- Databases
('What does SQL stand for?', '["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"]', 0, 'databases', '2nd', 'easy'),
('Which command is used to retrieve data from a database?', '["INSERT", "UPDATE", "SELECT", "DELETE"]', 2, 'databases', '2nd', 'easy'),
('What is a primary key?', '["First column", "Unique identifier", "Foreign reference", "Index"]', 1, 'databases', '2nd', 'easy'),
('Which normal form eliminates transitive dependencies?', '["1NF", "2NF", "3NF", "BCNF"]', 2, 'databases', '2nd', 'medium'),
('What does ACID stand for in databases?', '["Atomicity, Consistency, Isolation, Durability", "Access, Control, Integration, Data", "Analysis, Configuration, Implementation, Design", "Association, Classification, Inheritance, Dependency"]', 0, 'databases', '2nd', 'medium'),
('What is a foreign key?', '["Primary key in another table", "Unique identifier", "Index", "Trigger"]', 0, 'databases', '2nd', 'easy'),
('Which SQL clause is used to filter groups?', '["WHERE", "HAVING", "GROUP BY", "ORDER BY"]', 1, 'databases', '2nd', 'medium'),
('What is a JOIN used for?', '["Combining tables", "Filtering data", "Sorting results", "Creating indexes"]', 0, 'databases', '2nd', 'easy'),
('What is a subquery?', '["Main query", "Query within a query", "Join operation", "Index"]', 1, 'databases', '2nd', 'medium'),
('What is database denormalization?', '["Adding redundancy for performance", "Removing redundancy", "Normalizing data", "Creating indexes"]', 0, 'databases', '2nd', 'medium'),
('Which index type provides fastest retrieval?', '["B-tree", "Hash index", "Bitmap index", "Full-text index"]', 1, 'databases', '2nd', 'hard'),
('What is a transaction?', '["Single SQL statement", "Unit of work that satisfies ACID", "Backup process", "User session"]', 1, 'databases', '2nd', 'medium'),
('What is a stored procedure?', '["User view", "Precompiled SQL code", "Database trigger", "System log"]', 1, 'databases', '2nd', 'medium'),
('What is NoSQL database?', '["SQL without joins", "Non-relational database", "New SQL", "Simple SQL"]', 1, 'databases', '2nd', 'easy'),
('What does CAP theorem describe?', '["Database scaling", "Trade-offs in distributed systems", "Query optimization", "Data compression"]', 1, 'databases', '2nd', 'hard');

-- ============================================
-- 3RD YEAR - Advanced Topics
-- ============================================

INSERT INTO questions (question_text, choices, correct_answer, category, year, difficulty) VALUES
-- Operating Systems
('What is the main function of an operating system?', '["Create documents", "Manage hardware resources", "Connect to internet", "Compile programs"]', 1, 'operating-systems', '3rd', 'easy'),
('What is a process?', '["Program in execution", "Program on disk", "Compiler", "User"]', 0, 'operating-systems', '3rd', 'easy'),
('What is a thread?', '["Process", "Lightweight process", "Program", "Operating system"]', 1, 'operating-systems', '3rd', 'easy'),
('What is deadlock?', '["Program crash", "Circular wait for resources", "Memory overflow", "CPU overload"]', 1, 'operating-systems', '3rd', 'medium'),
('What are the conditions for deadlock?', '["1 condition", "2 conditions", "4 conditions", "3 conditions"]', 2, 'operating-systems', '3rd', 'medium'),
('What is virtual memory?', '["Physical memory", "Disk space used as memory", "Cache memory", "Register"]', 1, 'operating-systems', '3rd', 'easy'),
('What is paging?', '["Memory allocation", "Memory management technique using fixed-size pages", "Disk storage", "CPU scheduling"]', 1, 'operating-systems', '3rd', 'medium'),
('What is CPU scheduling?', '["Disk management", "Process allocation to CPU", "Memory allocation", "Network management"]', 1, 'operating-systems', '3rd', 'easy'),
('What is RR (Round Robin) scheduling?', '["Priority-based", "Time slice based", "Shortest job first", "FCFS with priority"]', 1, 'operating-systems', '3rd', 'medium'),
('What is a semaphore?', '["Process", "Synchronization primitive", "Memory device", "CPU register"]', 1, 'operating-systems', '3rd', 'medium'),
('What is thrashing?', '["CPU overuse", "Excessive page faults", "Deadlock", "Memory leak"]', 1, 'operating-systems', '3rd', 'medium'),
('What is a file system?', '["Operating system", "Manages files on storage", "Network protocol", "Programming language"]', 1, 'operating-systems', '3rd', 'easy'),
('What is context switching?', '["User change", "Saving/restoring CPU state", "Memory swap", "Process termination"]', 1, 'operating-systems', '3rd', 'medium'),
('What is a critical section?', '["Secure area", "Code accessing shared resources", "Memory section", "System call"]', 1, 'operating-systems', '3rd', 'medium'),
('What is the purpose of a cache?', '["Main memory", "Fast storage for frequently accessed data", "Backup storage", "Virtual memory"]', 1, 'operating-systems', '3rd', 'easy'),

-- Computer Networks
('What does HTTP stand for?', '["HyperText Transfer Protocol", "High Transfer Text Protocol", "Hyper Transfer Text Program", "Home Tool Transfer Protocol"]', 0, 'networking', '3rd', 'easy'),
('What layer of OSI model handles routing?', '["Data Link", "Network", "Transport", "Application"]', 1, 'networking', '3rd', 'medium'),
('What is IP address?', '["User name", "Unique identifier for device on network", "Email address", "Phone number"]', 1, 'networking', '3rd', 'easy'),
('What does TCP stand for?', '["Transfer Control Protocol", "Transmission Control Protocol", "Transfer Communication Protocol", "Transmitted Computer Protocol"]', 1, 'networking', '3rd', 'easy'),
('What is the default port for HTTP?', '["443", "80", "21", "25"]', 1, 'networking', '3rd', 'easy'),
('What is DNS used for?', '["File transfer", "Domain name resolution", "Email service", "Remote login"]', 1, 'networking', '3rd', 'easy'),
('What is a router?', '["Connects computers within a network", "Connects different networks", "Amplifies signal", "Stores data"]', 1, 'networking', '3rd', 'easy'),
('What does LAN stand for?', '["Large Area Network", "Local Area Network", "Long Area Network", "Link Area Network"]', 1, 'networking', '3rd', 'easy'),
('What is the function of MAC address?', '["Identifies network", "Uniquely identifies network interface", "Routes packets", "Encrypts data"]', 1, 'networking', '3rd', 'medium'),
('What is SSL/TLS used for?', '["Faster transfer", "Secure communication", "File sharing", "Network routing"]', 1, 'networking', '3rd', 'easy'),
('What is the maximum segment size of TCP?', '["536 bytes", "1460 bytes", "1500 bytes", "65535 bytes"]', 1, 'networking', '3rd', 'hard'),
('What is CIDR?', '["Classful Internet Domain Routing", "Classless Inter-Domain Routing", "Computer Internet Data Routing", "Combined Internet Data Repository"]', 1, 'networking', '3rd', 'medium'),
('What is NAT?', '["Network Address Translation", "New Address Type", "Network Authentication", "Node Access Table"]', 0, 'networking', '3rd', 'medium'),
('What does DHCP stand for?', '["Dynamic Host Control Protocol", "Dynamic Host Configuration Protocol", "Data Host Communication Protocol", "Direct Host Connection Protocol"]', 1, 'networking', '3rd', 'medium'),
('What is a VPN used for?', '["Faster internet", "Secure private connection over public network", "File sharing", "Website hosting"]', 1, 'networking', '3rd', 'easy'),

-- Software Engineering
('What is the software development life cycle (SDLC)?', '["Programming language", "Process of developing software", "Testing framework", "Version control"]', 1, 'software-engineering', '3rd', 'easy'),
('What is Agile methodology?', '["Waterfall model", "Iterative and incremental development", "Big bang approach", "Sequential model"]', 1, 'software-engineering', '3rd', 'easy'),
('What is a use case?', '["Testing method", "Description of system functionality from user perspective", "Database design", "Code structure"]', 1, 'software-engineering', '3rd', 'easy'),
('What is unit testing?', '["Testing entire system", "Testing individual components", "User acceptance testing", "Performance testing"]', 1, 'software-engineering', '3rd', 'easy'),
('What is a design pattern?', '["Coding standard", "Reusable solution to common problems", "Testing framework", "Database schema"]', 1, 'software-engineering', '3rd', 'medium'),
('What is Scrum?', '["Programming language", "Agile framework for development", "Testing tool", "Database system"]', 1, 'software-engineering', '3rd', 'medium'),
('What is requirement gathering?', '["Coding phase", "Collecting user needs and specifications", "Testing phase", "Deployment"]', 1, 'software-engineering', '3rd', 'easy'),
('What is code review?', '["Running tests", "Examining code by peers", "Deploying code", "Writing documentation"]', 1, 'software-engineering', '3rd', 'easy'),
('What is technical debt?', '["Money owed for software", "Cost of rework due to shortcuts", "License fee", "Server cost"]', 1, 'software-engineering', '3rd', 'medium'),
('What is refactoring?', '["Rewriting from scratch", "Improving code structure without changing behavior", "Adding new features", "Fixing bugs only"]', 1, 'software-engineering', '3rd', 'easy'),
('What is a user story?', '["Long document", "Short description of feature from user perspective", "Technical specification", "Test case"]', 1, 'software-engineering', '3rd', 'easy'),
('What is CI/CD?', '["Computer Internet", "Continuous Integration/Continuous Deployment", "Central Input", "Code Integration"]', 1, 'software-engineering', '3rd', 'medium'),
('What is a sprint in Scrum?', '["Running fast", "Fixed time period for development", "Meeting", "Testing phase"]', 1, 'software-engineering', '3rd', 'medium'),
('What is black-box testing?', '["Testing internal code", "Testing without knowledge of internal structure", "Security testing", "Performance testing"]', 1, 'software-engineering', '3rd', 'medium'),
('What is a version control system?', '["Antivirus", "System to track changes in code", "Database", "Network tool"]', 1, 'software-engineering', '3rd', 'easy');

-- ============================================
-- 4TH YEAR - Advanced & Emerging Topics
-- ============================================

INSERT INTO questions (question_text, choices, correct_answer, category, year, difficulty) VALUES
-- Information Management
('What is the primary goal of information management?', '["Data storage only", "Effective use and protection of information", "Building websites", "Network management"]', 1, 'information-management', '4th', 'easy'),
('What is a knowledge management system?', '["Database only", "System for capturing and sharing knowledge", "File system", "Spreadsheet"]', 1, 'information-management', '4th', 'medium'),
('What is data governance?', '["Data storage", "Framework for managing data assets", "Database backup", "Network management"]', 1, 'information-management', '4th', 'medium'),
('What is Big Data?', '["Small files", "Large and complex data sets", "Compressed data", "Simple data"]', 1, 'information-management', '4th', 'easy'),
('What are the 5 Vs of Big Data?', '["Volume, Velocity, Variety, Veracity, Value", "Video, Voice, View, Visual, Vector", "Version, Variable, View, Value, Virtual", "Virtual, Variable, Volume, View, Value"]', 0, 'information-management', '4th', 'medium'),
('What is data mining?', '["Physical excavation", "Extracting patterns from large datasets", "Deleting data", "Storing data"]', 1, 'information-management', '4th', 'easy'),
('What is a data warehouse?', '["Storage building", "Central repository for analytical data", "Backup device", "Network storage"]', 1, 'information-management', '4th', 'easy'),
('What is ETL in data warehousing?', '["Extract, Transform, Load", "Easy Tool Language", "Electronic Transfer Link", "End to End Transfer"]', 0, 'information-management', '4th', 'medium'),
('What is business intelligence?', '["AI technology", "Technologies for business data analysis", "Network intelligence", "Security system"]', 1, 'information-management', '4th', 'easy'),
('What is a data lake?', '["Recreational area", "Repository storing raw data in native format", "Database backup", "File folder"]', 1, 'information-management', '4th', 'medium'),
('What is data quality?', '["Data size", "Fitness of data for intended use", "Data speed", "Data color"]', 1, 'information-management', '4th', 'medium'),
('What is master data management (MDM)?', '["Master password", "Process of maintaining consistent master data", "Database backup", "File encryption"]', 1, 'information-management', '4th', 'hard'),
('What is data integration?', '["Splitting data", "Combining data from different sources", "Deleting data", "Compressing data"]', 1, 'information-management', '4th', 'easy'),
('What is a data mart?', '["Supermarket", "Subset of data warehouse for specific department", "Database", "Network"]', 1, 'information-management', '4th', 'medium'),
('What is data visualization?', '["Data storage", "Representing data graphically", "Data deletion", "Data encryption"]', 1, 'information-management', '4th', 'easy'),

-- System Analysis and Design
('What is system analysis?', '["Coding phase", "Studying and understanding current system", "Testing", "Maintenance"]', 1, 'system-analysis', '4th', 'easy'),
('What is a feasibility study?', '["Testing the system", "Determining if project is practical", "Designing the system", "Deploying the system"]', 1, 'system-analysis', '4th', 'easy'),
('What is a requirement specification document?', '["Code documentation", "Detailed description of system requirements", "User manual", "Test plan"]', 1, 'system-analysis', '4th', 'easy'),
('What is system design?', '["Coding", "Planning the system architecture", "Testing", "Maintenance"]', 1, 'system-analysis', '4th', 'easy'),
('What is a data flow diagram (DFD)?', '["Network diagram", "Visual representation of data flow", "Database schema", "Flowchart"]', 1, 'system-analysis', '4th', 'easy'),
('What is an ER diagram used for?', '["Network design", "Database design", "Program design", "Website design"]', 1, 'system-analysis', '4th', 'easy'),
('What is prototyping?', '["Final system", "Preliminary version for feedback", "Testing phase", "Documentation"]', 1, 'system-analysis', '4th', 'easy'),
('What is the difference between system analysis and design?', '["Same thing", "Analysis studies, design plans", "Analysis is coding", "Design is testing"]', 1, 'system-analysis', '4th', 'medium'),
('What are the types of feasibility study?', '["1 type", "3 types", "5 types", "2 types"]', 1, 'system-analysis', '4th', 'medium'),
('What is system implementation?', '["Planning phase", "Putting system into operation", "Analysis phase", "Design phase"]', 1, 'system-analysis', '4th', 'easy'),
('What is system testing?', '["Running code", "Evaluating system against requirements", "Writing code", "Planning"]', 1, 'system-analysis', '4th', 'easy'),
('What is system maintenance?', '["Development", "Keeping system operational after deployment", "Testing", "Design"]', 1, 'system-analysis', '4th', 'easy'),
('What is a use case diagram?', '["Database diagram", "Shows user interactions with system", "Network diagram", "Flowchart"]', 1, 'system-analysis', '4th', 'easy'),
('What is object-oriented analysis?', '["Writing code", "Analyzing requirements using objects", "Database design", "Network planning"]', 1, 'system-analysis', '4th', 'medium'),
('What is a class diagram?', '["Class schedule", "Shows classes and their relationships", "Database schema", "Network diagram"]', 1, 'system-analysis', '4th', 'medium'),

-- IT Project Management
('What is project management?', '["Writing code", "Planning, organizing, and controlling projects", "Testing software", "Database design"]', 1, 'project-management', '4th', 'easy'),
('What is project scope?', '["Project timeline", "Boundaries and deliverables of project", "Project cost", "Project team"]', 1, 'project-management', '4th', 'easy'),
('What is a Gantt chart?', '["Bar chart showing project schedule", "Pie chart", "Flowchart", "Network diagram"]', 0, 'project-management', '4th', 'easy'),
('What is critical path in project management?', '["Longest path of dependent tasks", "Shortest path", "Most important task", "First task"]', 0, 'project-management', '4th', 'medium'),
('What is risk management?', '["Avoiding all risks", "Identifying and mitigating potential problems", "Managing budgets", "Scheduling meetings"]', 1, 'project-management', '4th', 'easy'),
('What is a project charter?', '["Project contract", "Document authorizing the project", "Project report", "Project schedule"]', 1, 'project-management', '4th', 'medium'),
('What is a work breakdown structure (WBS)?', '["Organizational chart", "Hierarchical decomposition of project scope", "Timeline", "Budget"]', 1, 'project-management', '4th', 'medium'),
('What is project scope creep?', '["Fast project", "Uncontrolled expansion of project scope", "Project delay", "Budget increase"]', 1, 'project-management', '4th', 'easy'),
('What is a stakeholder?', '["Project owner only", "Person or group with interest in project outcome", "Project manager", "Developer only"]', 1, 'project-management', '4th', 'easy'),
('What is the triple constraint of project management?', '["Time, Cost, Scope", "People, Process, Product", "Plan, Execute, Control", "Budget, Team, Tools"]', 0, 'project-management', '4th', 'medium'),
('What is project estimation?', '["Exact project timeline", "Predicting project time, cost, and resources", "Project scheduling", "Team allocation"]', 1, 'project-management', '4th', 'easy'),
('What is agile project management?', '["Waterfall approach", "Iterative and flexible approach", "No planning", "Rigid approach"]', 1, 'project-management', '4th', 'easy'),
('What is a project milestone?', '["Daily task", "Significant point or event in project", "Budget review", "Team meeting"]', 1, 'project-management', '4th', 'easy'),
('What is resource allocation?', '["Budget planning", "Assigning resources to project tasks", "Timeline creation", "Risk assessment"]', 1, 'project-management', '4th', 'easy'),
('What is project closure?', '["Starting project", "Completing all project activities", "Planning phase", "Testing phase"]', 1, 'project-management', '4th', 'easy'),

-- Emerging Technologies
('What is Artificial Intelligence (AI)?', '["Human intelligence", "Machines simulating human intelligence", "Advanced calculators", "Network system"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Machine Learning?', '["Hardware", "AI subset that learns from data", "Programming language", "Database system"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Deep Learning?', '["Advanced algorithm", "Neural networks with multiple layers", "Fast processing", "Deep storage"]', 1, 'emerging-tech', '4th', 'medium'),
('What is the Internet of Things (IoT)?', '["Web browsing", "Connected devices exchanging data", "Social network", "Email system"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Blockchain?', '["Database", "Distributed ledger technology", "Network protocol", "Programming language"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Cloud Computing?', '["Weather computing", "On-demand computing resources over internet", "Local network", "Desktop computer"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Virtual Reality (VR)?', '["Real world simulation", "Computer-generated immersive environment", "Television", "Video game"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Augmented Reality (AR)?', '["Virtual world", "Overlaying digital content on real world", "3D movie", "Video call"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Cybersecurity?', '["Protecting computers and networks from threats", "Installing antivirus only", "Creating passwords", "Data storage"]', 0, 'emerging-tech', '4th', 'easy'),
('What is Edge Computing?', '["Central computing", "Processing data near the source", "Cloud storage", "Mainframe computing"]', 1, 'emerging-tech', '4th', 'medium'),
('What is 5G?', '["4G upgrade", "Fifth generation mobile network", "WiFi standard", "Bluetooth version"]', 1, 'emerging-tech', '4th', 'easy'),
('What is Quantum Computing?', '["Fast classical computer", "Uses quantum mechanics for computation", "Supercomputer", "Mainframe"]', 1, 'emerging-tech', '4th', 'medium'),
('What is Natural Language Processing (NLP)?', '["Programming language", "AI for understanding human language", "Text editor", "Database query"]', 1, 'emerging-tech', '4th', 'medium'),
('What is Computer Vision?', '["Security cameras", "AI for interpreting images and videos", "Video editing", "Screen display"]', 1, 'emerging-tech', '4th', 'medium'),
('What is Robotic Process Automation (RPA)?', '["Physical robots", "Software robots automating repetitive tasks", "Gaming bots", "Chatbots only"]', 1, 'emerging-tech', '4th', 'medium');

-- Verify count
SELECT 'Total questions inserted:', COUNT(*) FROM questions;