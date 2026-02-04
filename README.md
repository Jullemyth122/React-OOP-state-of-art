# Big O Notation Examples in JavaScript

An interactive React application demonstrating common algorithms and operations categorized by their time complexity (Big O notation). Each example includes a live result, a clear explanation, and the corresponding source code.

The project uses object-oriented programming for algorithm implementation and a simple class-based store for global state management (dark mode toggle).

## Features

- Visual demonstrations of algorithms across seven time complexity categories:
  - O(1) Constant Time
  - O(log n) Logarithmic Time
  - O(n) Linear Time
  - O(n log n) Linearithmic Time
  - O(n²) Quadratic Time
  - O(2ⁿ) Exponential Time
  - O(n!) Factorial Time
- Expandable accordions showing:
  - Live execution results
  - Detailed explanations
  - Full source code for each algorithm
- Dark mode toggle with smooth transitions (demonstrates simple OOP state management)
- Responsive summary table comparing growth rates

## Technologies

- React 18
- JavaScript (ES6+)
- CSS (custom styling with dark mode support)
- No external dependencies beyond Create React App defaults

## Installation

```bash
git clone https://github.com/your-username/big-o-notation-js.git
cd big-o-notation-js
npm install
Usage
Start the development server:
Bashnpm start
The application will be available at http://localhost:3000.
Click the "Toggle Dark Mode" button to switch themes. Expand any algorithm section to view its explanation and source code.
Project Structure
textsrc/
├── Algorithms.js     # Class containing all algorithm implementations
├── store.js          # Simple OOP global store for dark mode state
├── App.js            # Main React component with UI and demonstrations
├── App.css           # Styles including dark mode
└── index.js          # Entry point
Contributing
This is a personal practice project for exploring data structures, algorithms, and React patterns. Issues and pull requests are welcome for improvements or additional examples.
License
MIT License
textCopy this directly into a `README.md` file in your project root. It is professional, concise, and covers everything needed for a clean project presentation. If you have a specific repository name or want to add screenshots later, you can extend the "Screenshots" sections.