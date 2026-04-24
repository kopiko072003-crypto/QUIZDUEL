// src/utils/questionBank.ts
// Question bank for QuizDuel - Computer Science 1st to 4th Year

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  category: string;
  year: '1st' | '2nd' | '3rd' | '4th';
  difficulty: 'easy' | 'medium' | 'hard';
}

export const questionBank: Question[] = [
  // ============================================
  // 1ST YEAR - Introduction to Computing
  // ============================================
  
  // Computer Fundamentals
  {
    id: '1st-cf-001',
    text: 'What is the main function of the CPU?',
    options: ['To store data permanently', 'To process instructions and data', 'To display graphics', 'To connect to the internet'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-002',
    text: 'Which component is considered the "brain" of the computer?',
    options: ['RAM', 'CPU', 'Hard Drive', 'Motherboard'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-003',
    text: 'What does RAM stand for?',
    options: ['Random Access Memory', 'Read Only Memory', 'Rapid Access Module', 'Random Allocation Memory'],
    correctIndex: 0,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-004',
    text: 'Which of the following is an input device?',
    options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
    correctIndex: 2,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-005',
    text: 'What is the function of an operating system?',
    options: ['Create documents', 'Manage hardware and software resources', 'Connect to networks', 'Process data'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-006',
    text: 'Which unit measures the speed of a processor?',
    options: ['Megabyte', 'Gigahertz', 'Megapixels', 'Volts'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-007',
    text: 'What is binary code composed of?',
    options: ['Letters and numbers', '0 and 1', 'Images and sounds', 'Colors and shapes'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-008',
    text: 'Which storage device has the largest capacity?',
    options: ['Floppy disk', 'USB flash drive', 'Hard disk', 'CD-ROM'],
    correctIndex: 2,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-009',
    text: 'What is software?',
    options: ['Physical parts of a computer', 'Programs that run on a computer', 'The casing of the computer', 'Power supply unit'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-010',
    text: 'Which port is commonly used to connect a mouse?',
    options: ['USB', 'HDMI', 'VGA', 'Ethernet'],
    correctIndex: 0,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-011',
    text: 'What does GUI stand for?',
    options: ['Graphical User Interface', 'General User Interface', 'Graphic Utility Input', 'Global User Integration'],
    correctIndex: 0,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-012',
    text: 'Which memory is volatile?',
    options: ['ROM', 'Hard Drive', 'RAM', 'SSD'],
    correctIndex: 2,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-013',
    text: 'What is a byte?',
    options: ['4 bits', '8 bits', '16 bits', '32 bits'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-cf-014',
    text: 'Which device converts digital signals to analog for display?',
    options: ['CPU', 'GPU', 'RAM', 'PSU'],
    correctIndex: 1,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-cf-015',
    text: 'What is the main board of a computer called?',
    options: ['CPU', 'RAM', 'Motherboard', 'Hard Drive'],
    correctIndex: 2,
    category: 'computer-fundamentals',
    year: '1st',
    difficulty: 'easy'
  },

  // Programming Basics
  {
    id: '1st-pb-001',
    text: 'What is a variable in programming?',
    options: ['A fixed value', 'A container for storing data', 'A function', 'A loop'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-002',
    text: 'Which operator is used for assignment in most programming languages?',
    options: ['==', '=', '+=', ':='],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-003',
    text: 'What is a function in programming?',
    options: ['A type of loop', 'A reusable block of code', 'A variable', 'A data type'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-004',
    text: 'Which loop executes at least once?',
    options: ['for loop', 'while loop', 'do-while loop', 'foreach loop'],
    correctIndex: 2,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-pb-005',
    text: 'What is an array?',
    options: ['A single value', 'A collection of values', 'A function', 'An operator'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-006',
    text: 'What is the correct syntax for a comment in Python?',
    options: ['// comment', '/* comment */', '# comment', '-- comment'],
    correctIndex: 2,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-007',
    text: 'What is an algorithm?',
    options: ['A programming language', 'A step-by-step procedure', 'A data type', 'An operating system'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-008',
    text: 'Which data type holds decimal numbers?',
    options: ['int', 'char', 'float', 'boolean'],
    correctIndex: 2,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-009',
    text: 'What is debugging?',
    options: ['Writing code', 'Finding and fixing errors', 'Running a program', 'Compiling code'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-010',
    text: 'What is the output of 5 + 3 * 2 in programming?',
    options: ['16', '11', '13', '10'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-pb-011',
    text: 'What is a conditional statement?',
    options: ['A loop structure', 'A decision-making structure', 'A data type', 'A function call'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-012',
    text: 'Which keyword is used to define a function in Python?',
    options: ['function', 'def', 'func', 'define'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-013',
    text: 'What is pseudocode?',
    options: ['A programming language', 'English-like description of an algorithm', 'A data structure', 'An error message'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-014',
    text: 'What is a flowchart used for?',
    options: ['Writing programs', 'Visualizing algorithms', 'Storing data', 'Compiling code'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-pb-015',
    text: 'What does IDE stand for?',
    options: ['Internet Development Environment', 'Integrated Development Environment', 'Internal Data Exchange', 'Independent Development Engine'],
    correctIndex: 1,
    category: 'programming-basics',
    year: '1st',
    difficulty: 'easy'
  },

  // Mathematics
  {
    id: '1st-math-001',
    text: 'What is the derivative of x²?',
    options: ['x', '2x', '2', 'x²'],
    correctIndex: 1,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-002',
    text: 'What is the value of π (pi) approximately?',
    options: ['3.14', '3.41', '2.14', '4.13'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-math-003',
    text: 'Solve: log₂(8) = ?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-004',
    text: 'What is the integral of 2x dx?',
    options: ['x² + C', '2x² + C', 'x + C', '2 + C'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-005',
    text: 'What is the determinant of a 2x2 matrix [[a,b],[c,d]]?',
    options: ['ad + bc', 'ad - bc', 'ac - bd', 'ac + bd'],
    correctIndex: 1,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-006',
    text: 'What is sin(90°)?',
    options: ['0', '1', '-1', '0.5'],
    correctIndex: 1,
    category: 'mathematics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-math-007',
    text: 'Simplify: (x³)(x⁴)',
    options: ['x⁷', 'x¹²', 'x', 'x⁵'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-math-008',
    text: 'What is the slope of the line y = 3x + 5?',
    options: ['3', '5', '8', '0'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'easy'
  },
  {
    id: '1st-math-009',
    text: 'What is eˣ derivative?',
    options: ['eˣ', 'xeˣ', 'eˣ⁺¹', 'eˣ⁻¹'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-010',
    text: 'What is the limit of (x²-1)/(x-1) as x approaches 1?',
    options: ['0', '1', '2', 'Undefined'],
    correctIndex: 2,
    category: 'mathematics',
    year: '1st',
    difficulty: 'medium'
  },
  {
    id: '1st-math-011',
    text: 'What is the inverse of a 2x2 matrix?',
    options: ['Swap diagonal elements', 'Divide by determinant', 'Negate off-diagonal', 'All of the above'],
    correctIndex: 1,
    category: 'mathematics',
    year: '1st',
    difficulty: 'hard'
  },
  {
    id: '1st-math-012',
    text: 'What is the Maclaurin series expansion of eˣ?',
    options: ['Σxⁿ/n!', 'Σn!/xⁿ', 'Σ(-1)ⁿx²ⁿ/(2n)!', 'Σx²ⁿ/n!'],
    correctIndex: 0,
    category: 'mathematics',
    year: '1st',
    difficulty: 'hard'
  },

  // ============================================
  // 2ND YEAR - Core CS Subjects
  // ============================================

  // Data Structures
  {
    id: '2nd-ds-001',
    text: 'What is the time complexity of accessing an element in an array by index?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    correctIndex: 0,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-002',
    text: 'Which data structure follows LIFO (Last In First Out)?',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-003',
    text: 'What is the time complexity of searching in a binary search tree?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    correctIndex: 2,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-004',
    text: 'Which data structure is best for BFS traversal?',
    options: ['Stack', 'Queue', 'Array', 'Tree'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-005',
    text: 'What is a linked list?',
    options: ['Contiguous memory allocation', 'Nodes connected by pointers', 'Fixed-size array', 'Hash table'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-006',
    text: 'Which tree is self-balancing?',
    options: ['Binary Tree', 'AVL Tree', 'Decision Tree', 'Parse Tree'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-007',
    text: 'What is the maximum number of nodes at level k in a binary tree?',
    options: ['k', '2k', '2ᵏ', 'k²'],
    correctIndex: 2,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-008',
    text: 'Which data structure is used in recursion?',
    options: ['Queue', 'Stack', 'Array', 'Heap'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-009',
    text: 'What is a hash table?',
    options: ['Sorted array', 'Key-value pair storage', 'Linked list', 'Binary tree'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-010',
    text: 'What is the worst-case time complexity of quick sort?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correctIndex: 2,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-011',
    text: 'Which traversal visits root first in a binary tree?',
    options: ['Inorder', 'Preorder', 'Postorder', 'Level order'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-012',
    text: 'What is a min-heap?',
    options: ['Parent is smaller than children', 'Parent is larger than children', 'All elements equal', 'Random arrangement'],
    correctIndex: 0,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-ds-013',
    text: 'What is the space complexity of merge sort?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    correctIndex: 1,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-014',
    text: 'What is a deque?',
    options: ['Double-ended queue', 'Data encryption', 'Dynamic array', 'Decision tree'],
    correctIndex: 0,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-ds-015',
    text: 'Which sorting algorithm is stable?',
    options: ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'],
    correctIndex: 2,
    category: 'data-structures',
    year: '2nd',
    difficulty: 'medium'
  },

  // Algorithms
  {
    id: '2nd-algo-001',
    text: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-algo-002',
    text: 'Which algorithm uses divide and conquer?',
    options: ['Linear search', 'Binary search', 'Bubble sort', 'Sequential search'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-algo-003',
    text: 'What is Dijkstra\'s algorithm used for?',
    options: ['Sorting', 'Shortest path', 'Graph coloring', 'String matching'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-004',
    text: 'Which algorithm finds minimum spanning tree?',
    options: ['Bellman-Ford', 'Kruskal\'s', 'Floyd-Warshall', 'A*'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-005',
    text: 'What is dynamic programming mainly used for?',
    options: ['Sorting', 'Optimization with overlapping subproblems', 'Searching', 'Graph traversal'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-006',
    text: 'Which is NOT a comparison-based sorting algorithm?',
    options: ['Quick sort', 'Merge sort', 'Counting sort', 'Heap sort'],
    correctIndex: 2,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-007',
    text: 'What is the time complexity of BFS on a graph?',
    options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
    correctIndex: 2,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-008',
    text: 'Which algorithm uses greedy approach?',
    options: ['Dijkstra\'s', 'Bellman-Ford', 'Floyd-Warshall', 'All of the above'],
    correctIndex: 0,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-009',
    text: 'What is the time complexity of depth-first search?',
    options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V * E)'],
    correctIndex: 2,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-010',
    text: 'Which algorithm is used for string matching?',
    options: ['KMP', 'Dijkstra', 'Kruskal', 'Prim'],
    correctIndex: 0,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-011',
    text: 'What is memoization?',
    options: ['Sorting technique', 'Caching computed results', 'Memory allocation', 'Compression'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-012',
    text: 'Which algorithm finds strongly connected components?',
    options: ['Kruskal', 'Tarjan\'s', 'Dijkstra', 'Bellman-Ford'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'hard'
  },
  {
    id: '2nd-algo-013',
    text: 'What is the time complexity of insertion sort in worst case?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correctIndex: 2,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-014',
    text: 'Which algorithm uses backtracking?',
    options: ['N-Queens', 'Kruskal', 'Dijkstra', 'Binary search'],
    correctIndex: 0,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-algo-015',
    text: 'What is Big O notation used for?',
    options: ['Memory measurement', 'Time complexity analysis', 'Space complexity', 'Network speed'],
    correctIndex: 1,
    category: 'algorithms',
    year: '2nd',
    difficulty: 'easy'
  },

  // Database Management
  {
    id: '2nd-db-001',
    text: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
    correctIndex: 0,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-002',
    text: 'Which command is used to retrieve data from a database?',
    options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
    correctIndex: 2,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-003',
    text: 'What is a primary key?',
    options: ['First column', 'Unique identifier', 'Foreign reference', 'Index'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-004',
    text: 'Which normal form eliminates transitive dependencies?',
    options: ['1NF', '2NF', '3NF', 'BCNF'],
    correctIndex: 2,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-005',
    text: 'What does ACID stand for in databases?',
    options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integration, Data', 'Analysis, Configuration, Implementation, Design', 'Association, Classification, Inheritance, Dependency'],
    correctIndex: 0,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-006',
    text: 'What is a foreign key?',
    options: ['Primary key in another table', 'Unique identifier', 'Index', 'Trigger'],
    correctIndex: 0,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-007',
    text: 'Which SQL clause is used to filter groups?',
    options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-008',
    text: 'What is a JOIN used for?',
    options: ['Combining tables', 'Filtering data', 'Sorting results', 'Creating indexes'],
    correctIndex: 0,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-009',
    text: 'What is a subquery?',
    options: ['Main query', 'Query within a query', 'Join operation', 'Index'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-010',
    text: 'What is database denormalization?',
    options: ['Adding redundancy for performance', 'Removing redundancy', 'Normalizing data', 'Creating indexes'],
    correctIndex: 0,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-011',
    text: 'Which index type provides fastest retrieval?',
    options: ['B-tree', 'Hash index', 'Bitmap index', 'Full-text index'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'hard'
  },
  {
    id: '2nd-db-012',
    text: 'What is a transaction?',
    options: ['Single SQL statement', 'Unit of work that satisfies ACID', 'Backup process', 'User session'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-013',
    text: 'What is a stored procedure?',
    options: ['User view', 'Precompiled SQL code', 'Database trigger', 'System log'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-db-014',
    text: 'What is NoSQL database?',
    options: ['SQL without joins', 'Non-relational database', 'New SQL', 'Simple SQL'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-db-015',
    text: 'What does CAP theorem describe?',
    options: ['Database scaling', 'Trade-offs in distributed systems', 'Query optimization', 'Data compression'],
    correctIndex: 1,
    category: 'databases',
    year: '2nd',
    difficulty: 'hard'
  },

  // Object-Oriented Programming
  {
    id: '2nd-oop-001',
    text: 'What is encapsulation?',
    options: ['Inheriting properties', 'Hiding internal details', 'Overriding methods', 'Creating objects'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-002',
    text: 'What is inheritance in OOP?',
    options: ['Creating new objects', 'Acquiring properties from parent class', 'Hiding data', 'Overloading methods'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-003',
    text: 'What is polymorphism?',
    options: ['Multiple inheritance', 'Objects taking many forms', 'Data hiding', 'Method overloading only'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-004',
    text: 'What is a class?',
    options: ['An instance', 'A blueprint for objects', 'A function', 'A variable'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-005',
    text: 'What is an object?',
    options: ['A class', 'Instance of a class', 'A function', 'A data type'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-006',
    text: 'What is a constructor?',
    options: ['Destructor', 'Method called when object is created', 'Static method', 'Abstract method'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-007',
    text: 'What is method overloading?',
    options: ['Same name, different parameters', 'Same name, same parameters', 'Inheritance', 'Polymorphism only'],
    correctIndex: 0,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-008',
    text: 'What is method overriding?',
    options: ['Redefining parent method in child', 'Adding new methods', 'Creating interfaces', 'Overloading'],
    correctIndex: 0,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-009',
    text: 'What is abstraction?',
    options: ['Hiding complex implementation', 'Showing all details', 'Creating classes', 'Inheritance'],
    correctIndex: 0,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-oop-010',
    text: 'What is an abstract class?',
    options: ['A class that cannot be instantiated', 'A class with only static methods', 'A final class', 'A interface'],
    correctIndex: 0,
    category: 'oop',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-oop-011',
    text: 'What is an interface?',
    options: ['User interface', 'Contract with abstract methods', 'Class with constructors', 'Private class'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-oop-012',
    text: 'What is composition?',
    options: ['Inheritance', 'Has-a relationship', 'Multiple inheritance', 'Overloading'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-oop-013',
    text: 'What is aggregation?',
    options: ['Strong composition', 'Weak has-a relationship', 'Inheritance', 'Polymorphism'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-oop-014',
    text: 'What is the purpose of access modifiers?',
    options: ['Improve performance', 'Control visibility', 'Increase security', 'Both B and C'],
    correctIndex: 3,
    category: 'oop',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-oop-015',
    text: 'What is a destructor?',
    options: ['Constructor opposite', 'Called when object is destroyed', 'Static method', 'Private method'],
    correctIndex: 1,
    category: 'oop',
    year: '2nd',
    difficulty: 'easy'
  },

  // Discrete Mathematics
  {
    id: '2nd-dm-001',
    text: 'What is a proposition in logic?',
    options: ['A question', 'A statement that is either true or false', 'An equation', 'A variable'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-002',
    text: 'What is the truth value of (A ∧ B) when A=true and B=false?',
    options: ['True', 'False', 'Unknown', 'Neither'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-003',
    text: 'What does ¬ (NOT) represent in logic?',
    options: ['Conjunction', 'Disjunction', 'Negation', 'Implication'],
    correctIndex: 2,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-004',
    text: 'What is a set?',
    options: ['Ordered collection', 'Unordered collection of distinct elements', 'List', 'Array'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-005',
    text: 'What is the cardinality of set {1, 2, 3}?',
    options: ['2', '3', '4', '1'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-006',
    text: 'What is A ∪ B (union)?',
    options: ['Elements in both A and B', 'Elements in A or B or both', 'Elements only in A', 'Elements only in B'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-007',
    text: 'What is A ∩ B (intersection)?',
    options: ['Elements in both A and B', 'Elements in A or B', 'Elements only in A', 'Elements in neither'],
    correctIndex: 0,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-008',
    text: 'What is a graph?',
    options: ['Chart', 'Vertices connected by edges', 'Tree structure', 'Network only'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-009',
    text: 'What is a path in graph theory?',
    options: ['Cycle', 'Sequence of vertices connected by edges', 'Complete graph', 'Tree'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'easy'
  },
  {
    id: '2nd-dm-010',
    text: 'What is a tree in graph theory?',
    options: ['Cyclic graph', 'Connected acyclic graph', 'Complete graph', 'Bipartite graph'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-dm-011',
    text: 'What is De Morgan\'s Law?',
    options: ['(A∪B)\'=A\'∩B\'', 'A+A=A', 'A·A=A', 'A+1=1'],
    correctIndex: 0,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-dm-012',
    text: 'What is an equivalence relation?',
    options: ['Reflexive, symmetric, transitive', 'Only reflexive', 'Only transitive', 'Irreflexive'],
    correctIndex: 0,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-dm-013',
    text: 'How many edges does a complete graph K₅ have?',
    options: ['5', '10', '15', '20'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-dm-014',
    text: 'What is a boolean algebra?',
    options: ['Algebra with numbers', 'Algebra with true/false values', 'Linear algebra', 'Calculus'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },
  {
    id: '2nd-dm-015',
    text: 'What is the principle of mathematical induction?',
    options: ['Proof by contradiction', 'Base case and inductive step', 'Direct proof', 'Counterexample'],
    correctIndex: 1,
    category: 'discrete-math',
    year: '2nd',
    difficulty: 'medium'
  },

  // ============================================
  // 3RD YEAR - Advanced Topics
  // ============================================

  // Operating Systems
  {
    id: '3rd-os-001',
    text: 'What is the main function of an operating system?',
    options: ['Create documents', 'Manage hardware resources', 'Connect to internet', 'Compile programs'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-002',
    text: 'What is a process?',
    options: ['Program in execution', 'Program on disk', 'Compiler', 'User'],
    correctIndex: 0,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-003',
    text: 'What is a thread?',
    options: ['Process', 'Lightweight process', 'Program', 'Operating system'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-004',
    text: 'What is deadlock?',
    options: ['Program crash', 'Circular wait for resources', 'Memory overflow', 'CPU overload'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-005',
    text: 'What are the conditions for deadlock?',
    options: ['1 condition', '2 conditions', '4 conditions', '3 conditions'],
    correctIndex: 2,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-006',
    text: 'What is virtual memory?',
    options: ['Physical memory', 'Disk space used as memory', 'Cache memory', 'Register'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-007',
    text: 'What is paging?',
    options: ['Memory allocation', 'Memory management technique using fixed-size pages', 'Disk storage', 'CPU scheduling'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-008',
    text: 'What is CPU scheduling?',
    options: ['Disk management', 'Process allocation to CPU', 'Memory allocation', 'Network management'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-009',
    text: 'What is RR (Round Robin) scheduling?',
    options: ['Priority-based', 'Time slice based', 'Shortest job first', 'FCFS with priority'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-010',
    text: 'What is a semaphore?',
    options: ['Process', 'Synchronization primitive', 'Memory device', 'CPU register'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-011',
    text: 'What is thrashing?',
    options: ['CPU overuse', 'Excessive page faults', 'Deadlock', 'Memory leak'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-012',
    text: 'What is a file system?',
    options: ['Operating system', 'Manages files on storage', 'Network protocol', 'Programming language'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-os-013',
    text: 'What is context switching?',
    options: ['User change', 'Saving/restoring CPU state', 'Memory swap', 'Process termination'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-014',
    text: 'What is a critical section?',
    options: ['Secure area', 'Code accessing shared resources', 'Memory section', 'System call'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-os-015',
    text: 'What is the purpose of a cache?',
    options: ['Main memory', 'Fast storage for frequently accessed data', 'Backup storage', 'Virtual memory'],
    correctIndex: 1,
    category: 'operating-systems',
    year: '3rd',
    difficulty: 'easy'
  },

  // Computer Networks
  {
    id: '3rd-net-001',
    text: 'What does HTTP stand for?',
    options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hyper Transfer Text Program', 'Home Tool Transfer Protocol'],
    correctIndex: 0,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-002',
    text: 'What layer of OSI model handles routing?',
    options: ['Data Link', 'Network', 'Transport', 'Application'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-net-003',
    text: 'What is IP address?',
    options: ['User name', 'Unique identifier for device on network', 'Email address', 'Phone number'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-004',
    text: 'What does TCP stand for?',
    options: ['Transfer Control Protocol', 'Transmission Control Protocol', 'Transfer Communication Protocol', 'Transmitted Computer Protocol'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-005',
    text: 'What is the default port for HTTP?',
    options: ['443', '80', '21', '25'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-006',
    text: 'What is DNS used for?',
    options: ['File transfer', 'Domain name resolution', 'Email service', 'Remote login'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-007',
    text: 'What is a router?',
    options: ['Connects computers within a network', 'Connects different networks', 'Amplifies signal', 'Stores data'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-008',
    text: 'What does LAN stand for?',
    options: ['Large Area Network', 'Local Area Network', 'Long Area Network', 'Link Area Network'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-009',
    text: 'What is the function of MAC address?',
    options: ['Identifies network', 'Uniquely identifies network interface', 'Routes packets', 'Encrypts data'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-net-010',
    text: 'What is SSL/TLS used for?',
    options: ['Faster transfer', 'Secure communication', 'File sharing', 'Network routing'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-net-011',
    text: 'What is the maximum segment size of TCP?',
    options: ['536 bytes', '1460 bytes', '1500 bytes', '65535 bytes'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'hard'
  },
  {
    id: '3rd-net-012',
    text: 'What is CIDR?',
    options: ['Classful Internet Domain Routing', 'Classless Inter-Domain Routing', 'Computer Internet Data Routing', 'Combined Internet Data Repository'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-net-013',
    text: 'What is NAT?',
    options: ['Network Address Translation', 'New Address Type', 'Network Authentication', 'Node Access Table'],
    correctIndex: 0,
    category: 'networking',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-net-014',
    text: 'What does DHCP stand for?',
    options: ['Dynamic Host Control Protocol', 'Dynamic Host Configuration Protocol', 'Data Host Communication Protocol', 'Direct Host Connection Protocol'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-net-015',
    text: 'What is a VPN used for?',
    options: ['Faster internet', 'Secure private connection over public network', 'File sharing', 'Website hosting'],
    correctIndex: 1,
    category: 'networking',
    year: '3rd',
    difficulty: 'easy'
  },

  // Software Engineering
  {
    id: '3rd-se-001',
    text: 'What is the software development life cycle (SDLC)?',
    options: ['Programming language', 'Process of developing software', 'Testing framework', 'Version control'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-002',
    text: 'What is Agile methodology?',
    options: ['Waterfall model', 'Iterative and incremental development', 'Big bang approach', 'Sequential model'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-003',
    text: 'What is a use case?',
    options: ['Testing method', 'Description of system functionality from user perspective', 'Database design', 'Code structure'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-004',
    text: 'What is unit testing?',
    options: ['Testing entire system', 'Testing individual components', 'User acceptance testing', 'Performance testing'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-005',
    text: 'What is a design pattern?',
    options: ['Coding standard', 'Reusable solution to common problems', 'Testing framework', 'Database schema'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-006',
    text: 'What is Scrum?',
    options: ['Programming language', 'Agile framework for development', 'Testing tool', 'Database system'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-007',
    text: 'What is requirement gathering?',
    options: ['Coding phase', 'Collecting user needs and specifications', 'Testing phase', 'Deployment'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-008',
    text: 'What is code review?',
    options: ['Running tests', 'Examining code by peers', 'Deploying code', 'Writing documentation'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-009',
    text: 'What is technical debt?',
    options: ['Money owed for software', 'Cost of rework due to shortcuts', 'License fee', 'Server cost'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-010',
    text: 'What is refactoring?',
    options: ['Rewriting from scratch', 'Improving code structure without changing behavior', 'Adding new features', 'Fixing bugs only'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-011',
    text: 'What is a user story?',
    options: ['Long document', 'Short description of feature from user perspective', 'Technical specification', 'Test case'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-se-012',
    text: 'What is CI/CD?',
    options: ['Computer Internet', 'Continuous Integration/Continuous Deployment', 'Central Input', 'Code Integration'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-013',
    text: 'What is a sprint in Scrum?',
    options: ['Running fast', 'Fixed time period for development', 'Meeting', 'Testing phase'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-014',
    text: 'What is black-box testing?',
    options: ['Testing internal code', 'Testing without knowledge of internal structure', 'Security testing', 'Performance testing'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-se-015',
    text: 'What is a version control system?',
    options: ['Antivirus', 'System to track changes in code', 'Database', 'Network tool'],
    correctIndex: 1,
    category: 'software-engineering',
    year: '3rd',
    difficulty: 'easy'
  },

  // Web Development
  {
    id: '3rd-web-001',
    text: 'What does HTML stand for?',
    options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyper Transfer Markup Language'],
    correctIndex: 0,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-002',
    text: 'What does CSS stand for?',
    options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Colorful Style Sheets'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-003',
    text: 'What is JavaScript primarily used for?',
    options: ['Server-side only', 'Client-side programming', 'Database management', 'Network configuration'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-004',
    text: 'What is a REST API?',
    options: ['Programming language', 'Architectural style for web services', 'Database', 'Server'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-web-005',
    text: 'What is the purpose of a web framework?',
    options: ['Design websites', 'Simplify development', 'Host websites', 'Secure websites'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-006',
    text: 'What is JSON?',
    options: ['Programming language', 'Data interchange format', 'Database', 'Server'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-007',
    text: 'What is responsive web design?',
    options: ['Fast loading', 'Adapts to different screen sizes', 'Secure design', 'Animated design'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-008',
    text: 'What is AJAX used for?',
    options: ['Creating animations', 'Asynchronous data exchange', 'Database connection', 'Server routing'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-web-009',
    text: 'What is the DOM?',
    options: ['Database', 'Document Object Model', 'Domain Name', 'Data Object'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-web-010',
    text: 'What is a cookie?',
    options: ['Baked good', 'Small data stored in browser', 'Programming language', 'Server type'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-011',
    text: 'What is the difference between GET and POST?',
    options: ['Same thing', 'GET retrieves, POST sends data', 'POST is faster', 'GET is more secure'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-012',
    text: 'What is a single-page application (SPA)?',
    options: ['One user website', 'Loads single HTML page and updates dynamically', 'Simple website', 'Static website'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-web-013',
    text: 'What is Node.js?',
    options: ['Programming language', 'JavaScript runtime', 'Database', 'Framework only'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'easy'
  },
  {
    id: '3rd-web-014',
    text: 'What is WebSocket?',
    options: ['Type of website', 'Bi-directional communication protocol', 'Database', 'Programming language'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },
  {
    id: '3rd-web-015',
    text: 'What is Cross-Origin Resource Sharing (CORS)?',
    options: ['Image format', 'Security mechanism for cross-origin requests', 'Database', 'Server type'],
    correctIndex: 1,
    category: 'web-development',
    year: '3rd',
    difficulty: 'medium'
  },

  // ============================================
  // 4TH YEAR - Advanced & Emerging Topics
  // ============================================

  // Information Management
  {
    id: '4th-im-001',
    text: 'What is the primary goal of information management?',
    options: ['Data storage only', 'Effective use and protection of information', 'Building websites', 'Network management'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-002',
    text: 'What is a knowledge management system?',
    options: ['Database only', 'System for capturing and sharing knowledge', 'File system', 'Spreadsheet'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-003',
    text: 'What is data governance?',
    options: ['Data storage', 'Framework for managing data assets', 'Database backup', 'Network management'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-004',
    text: 'What is Big Data?',
    options: ['Small files', 'Large and complex data sets', 'Compressed data', 'Simple data'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-005',
    text: 'What are the 5 V\'s of Big Data?',
    options: ['Volume, Velocity, Variety, Veracity, Value', 'Video, Voice, View, Visual, Vector', 'Version, Variable, View, Value, Virtual', 'Virtual, Variable, Volume, View, Value'],
    correctIndex: 0,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-006',
    text: 'What is data mining?',
    options: ['Physical excavation', 'Extracting patterns from large datasets', 'Deleting data', 'Storing data'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-007',
    text: 'What is a data warehouse?',
    options: ['Storage building', 'Central repository for analytical data', 'Backup device', 'Network storage'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-008',
    text: 'What is ETL in data warehousing?',
    options: ['Extract, Transform, Load', 'Easy Tool Language', 'Electronic Transfer Link', 'End to End Transfer'],
    correctIndex: 0,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-009',
    text: 'What is business intelligence?',
    options: ['AI technology', 'Technologies for business data analysis', 'Network intelligence', 'Security system'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-010',
    text: 'What is a data lake?',
    options: ['Recreational area', 'Repository storing raw data in native format', 'Database backup', 'File folder'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-011',
    text: 'What is data quality?',
    options: ['Data size', 'Fitness of data for intended use', 'Data speed', 'Data color'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-012',
    text: 'What is master data management (MDM)?',
    options: ['Master password', 'Process of maintaining consistent master data', 'Database backup', 'File encryption'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'hard'
  },
  {
    id: '4th-im-013',
    text: 'What is data integration?',
    options: ['Splitting data', 'Combining data from different sources', 'Deleting data', 'Compressing data'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-im-014',
    text: 'What is a data mart?',
    options: ['Supermarket', 'Subset of data warehouse for specific department', 'Database', 'Network'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-im-015',
    text: 'What is data visualization?',
    options: ['Data storage', 'Representing data graphically', 'Data deletion', 'Data encryption'],
    correctIndex: 1,
    category: 'information-management',
    year: '4th',
    difficulty: 'easy'
  },

  // System Analysis and Design
  {
    id: '4th-sad-001',
    text: 'What is system analysis?',
    options: ['Coding phase', 'Studying and understanding current system', 'Testing', 'Maintenance'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-002',
    text: 'What is a feasibility study?',
    options: ['Testing the system', 'Determining if project is practical', 'Designing the system', 'Deploying the system'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-003',
    text: 'What is a requirement specification document?',
    options: ['Code documentation', 'Detailed description of system requirements', 'User manual', 'Test plan'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-004',
    text: 'What is system design?',
    options: ['Coding', 'Planning the system architecture', 'Testing', 'Maintenance'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-005',
    text: 'What is a data flow diagram (DFD)?',
    options: ['Network diagram', 'Visual representation of data flow', 'Database schema', 'Flowchart'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-006',
    text: 'What is an ER diagram used for?',
    options: ['Network design', 'Database design', 'Program design', 'Website design'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-007',
    text: 'What is prototyping?',
    options: ['Final system', 'Preliminary version for feedback', 'Testing phase', 'Documentation'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-008',
    text: 'What is the difference between system analysis and design?',
    options: ['Same thing', 'Analysis studies, design plans', 'Analysis is coding', 'Design is testing'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-sad-009',
    text: 'What is a feasibility study types?',
    options: ['1 type', '3 types', '5 types', '2 types'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-sad-010',
    text: 'What is system implementation?',
    options: ['Planning phase', 'Putting system into operation', 'Analysis phase', 'Design phase'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-011',
    text: 'What is system testing?',
    options: ['Running code', 'Evaluating system against requirements', 'Writing code', 'Planning'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-012',
    text: 'What is system maintenance?',
    options: ['Development', 'Keeping system operational after deployment', 'Testing', 'Design'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-013',
    text: 'What is a use case diagram?',
    options: ['Database diagram', 'Shows user interactions with system', 'Network diagram', 'Flowchart'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-sad-014',
    text: 'What is object-oriented analysis?',
    options: ['Writing code', 'Analyzing requirements using objects', 'Database design', 'Network planning'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-sad-015',
    text: 'What is a class diagram?',
    options: ['Class schedule', 'Shows classes and their relationships', 'Database schema', 'Network diagram'],
    correctIndex: 1,
    category: 'system-analysis',
    year: '4th',
    difficulty: 'medium'
  },

  // IT Project Management
  {
    id: '4th-pm-001',
    text: 'What is project management?',
    options: ['Writing code', 'Planning, organizing, and controlling projects', 'Testing software', 'Database design'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-002',
    text: 'What is a project scope?',
    options: ['Project timeline', 'Boundaries and deliverables of project', 'Project cost', 'Project team'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-003',
    text: 'What is a Gantt chart?',
    options: ['Bar chart showing project schedule', 'Pie chart', 'Flowchart', 'Network diagram'],
    correctIndex: 0,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-004',
    text: 'What is critical path in project management?',
    options: ['Longest path of dependent tasks', 'Shortest path', 'Most important task', 'First task'],
    correctIndex: 0,
    category: 'project-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-pm-005',
    text: 'What is risk management?',
    options: ['Avoiding all risks', 'Identifying and mitigating potential problems', 'Managing budgets', 'Scheduling meetings'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-006',
    text: 'What is a project charter?',
    options: ['Project contract', 'Document authorizing the project', 'Project report', 'Project schedule'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-pm-007',
    text: 'What is a work breakdown structure (WBS)?',
    options: ['Organizational chart', 'Hierarchical decomposition of project scope', 'Timeline', 'Budget'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-pm-008',
    text: 'What is project scope creep?',
    options: ['Fast project', 'Uncontrolled expansion of project scope', 'Project delay', 'Budget increase'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-009',
    text: 'What is a stakeholder?',
    options: ['Project owner only', 'Person or group with interest in project outcome', 'Project manager', 'Developer only'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-010',
    text: 'What is the triple constraint of project management?',
    options: ['Time, Cost, Scope', 'People, Process, Product', 'Plan, Execute, Control', 'Budget, Team, Tools'],
    correctIndex: 0,
    category: 'project-management',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-pm-011',
    text: 'What is project estimation?',
    options: ['Exact project timeline', 'Predicting project time, cost, and resources', 'Project scheduling', 'Team allocation'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-012',
    text: 'What is agile project management?',
    options: ['Waterfall approach', 'Iterative and flexible approach', 'No planning', 'Rigid approach'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-013',
    text: 'What is a project milestone?',
    options: ['Daily task', 'Significant point or event in project', 'Budget review', 'Team meeting'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-014',
    text: 'What is resource allocation?',
    options: ['Budget planning', 'Assigning resources to project tasks', 'Timeline creation', 'Risk assessment'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-pm-015',
    text: 'What is project closure?',
    options: ['Starting project', 'Completing all project activities', 'Planning phase', 'Testing phase'],
    correctIndex: 1,
    category: 'project-management',
    year: '4th',
    difficulty: 'easy'
  },

  // Emerging Technologies
  {
    id: '4th-et-001',
    text: 'What is Artificial Intelligence (AI)?',
    options: ['Human intelligence', 'Machines simulating human intelligence', 'Advanced calculators', 'Network system'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-002',
    text: 'What is Machine Learning?',
    options: ['Hardware', 'AI subset that learns from data', 'Programming language', 'Database system'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-003',
    text: 'What is Deep Learning?',
    options: ['Advanced algorithm', 'Neural networks with multiple layers', 'Fast processing', 'Deep storage'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-004',
    text: 'What is the Internet of Things (IoT)?',
    options: ['Web browsing', 'Connected devices exchanging data', 'Social network', 'Email system'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-005',
    text: 'What is Blockchain?',
    options: ['Database', 'Distributed ledger technology', 'Network protocol', 'Programming language'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-006',
    text: 'What is Cloud Computing?',
    options: ['Weather computing', 'On-demand computing resources over internet', 'Local network', 'Desktop computer'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-007',
    text: 'What is Virtual Reality (VR)?',
    options: ['Real world simulation', 'Computer-generated immersive environment', 'Television', 'Video game'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-008',
    text: 'What is Augmented Reality (AR)?',
    options: ['Virtual world', 'Overlaying digital content on real world', '3D movie', 'Video call'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-009',
    text: 'What is Cybersecurity?',
    options: ['Protecting computers and networks from threats', 'Installing antivirus only', 'Creating passwords', 'Data storage'],
    correctIndex: 0,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-010',
    text: 'What is Edge Computing?',
    options: ['Central computing', 'Processing data near the source', 'Cloud storage', 'Mainframe computing'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-011',
    text: 'What is 5G?',
    options: ['4G upgrade', 'Fifth generation mobile network', 'WiFi standard', 'Bluetooth version'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-012',
    text: 'What is Quantum Computing?',
    options: ['Fast classical computer', 'Uses quantum mechanics for computation', 'Supercomputer', 'Mainframe'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-013',
    text: 'What is Natural Language Processing (NLP)?',
    options: ['Programming language', 'AI for understanding human language', 'Text editor', 'Database query'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-014',
    text: 'What is Computer Vision?',
    options: ['Security cameras', 'AI for interpreting images and videos', 'Video editing', 'Screen display'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-015',
    text: 'What is Robotic Process Automation (RPA)?',
    options: ['Physical robots', 'Software robots automating repetitive tasks', 'Gaming bots', 'Chatbots only'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-016',
    text: 'What is Serverless Computing?',
    options: ['No servers', 'Cloud model where server management is abstracted', 'Local server', 'Dedicated server'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-017',
    text: 'What is Microservices architecture?',
    options: ['Monolithic design', 'Structuring app as collection of small services', 'Single service', 'Mainframe design'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-018',
    text: 'What is DevOps?',
    options: ['Development and Operations', 'Practices combining development and operations', 'Programming language', 'Database system'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  },
  {
    id: '4th-et-019',
    text: 'What is Containerization (e.g., Docker)?',
    options: ['Physical containers', 'Packaging application with its dependencies', 'File compression', 'Data storage'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'medium'
  },
  {
    id: '4th-et-020',
    text: 'What is Data Science?',
    options: ['Storing data', 'Field using scientific methods to extract knowledge from data', 'Database management', 'File management'],
    correctIndex: 1,
    category: 'emerging-tech',
    year: '4th',
    difficulty: 'easy'
  }
];

// Utility functions
export function getRandomQuestions(count: number, year?: string): Question[] {
  let filtered = year ? questionBank.filter(q => q.year === year) : questionBank;
  const shuffled = [...filtered];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export function getQuestionsByYear(year: string): Question[] {
  return questionBank.filter(q => q.year === year);
}

export function getQuestionsByCategory(category: string): Question[] {
  return questionBank.filter(q => q.category === category);
}

export function getCategories(): string[] {
  return [...new Set(questionBank.map(q => q.category))];
}

export function getYears(): string[] {
  return ['1st', '2nd', '3rd', '4th'];
}

export function getQuestionCount(): { total: number; byYear: Record<string, number> } {
  const byYear: Record<string, number> = {};
  for (const year of getYears()) {
    byYear[year] = questionBank.filter(q => q.year === year).length;
  }
  return { total: questionBank.length, byYear };
}