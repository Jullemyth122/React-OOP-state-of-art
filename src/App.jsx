import { useState, useEffect } from 'react';
import { algorithms } from './Algorithms';
import { store } from './store';
import './App.css';

function App() {
  const [appState, setAppState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(setAppState);
    return unsubscribe;
  }, []);

  // Apply/remove 'dark' class on <body> for full-page dark mode
  useEffect(() => {
    document.body.classList.toggle('dark', appState.darkMode);
  }, [appState.darkMode]);

  const demoResults = {
    // O(1)
    firstElement: algorithms.getFirstElement([10, 20, 30, 40]),
    userAge: algorithms.getUserAge("user123"),
    banned: algorithms.isBanned("192.168.1.1"),
    stackPush: algorithms.stackOperation([1, 2, 3, 4, 5], "push", 11),
    tax: algorithms.calculateTax({ amount: 100, isLuxury: true, shipping: 10 }),

    // O(log n)
    binaryIndex: algorithms.binarySearch([1, 3, 5, 7, 9, 11], 7),
    sqrt: algorithms.integerSquareRoot(69),
    pow: algorithms.fastPow(3, 6),
    peakIndex: algorithms.findPeak([17, 33, 26, 11, 55, 111]),
    rotatedIndex: algorithms.searchRotated([7, 10, 23, 13, 22, 41], 7),

    // O(n)
    linearIndex: algorithms.linearSearch([10, 20, 30, 40, 50], 30),
    max: algorithms.findMax([15, 13, 16, 40, 26, 33, 45, 23, 88, 87, 12]),
    sum: algorithms.findSum([13, 11, 12, 8, 44, 22, 12, 7]),
    reverse: algorithms.reverseArray([11, 26, 19, 18, 27, 33, 22, 11]),
    count11: algorithms.countOccurrences([1, 1, 17, 18, 2, 33, 22, 11, 26, 19, 3, 2, 11], 11),
    freq: algorithms.frequencyCounter([1, 16, 3, 3, 2, 2, 111, 11, 1, 2, 33, 66, 55, 22, 11, 33, 27, 28, 19, 23]),
    upper: algorithms.toUpperCase("Hello World"),

    // O(n log n)
    sorted: algorithms.sortArray([5, 3, 8, 4, 2]),

    // O(n²)
    bubble: algorithms.bubbleSort([5, 3, 8, 4, 2]),

    // O(2ⁿ)
    fib: algorithms.fibonacciExponential(10),

    // O(n!)
    permsLength: algorithms.permutations([1, 2, 3]).length,
  };

  return (
    <div className="container">
      <button onClick={() => store.toggleDarkMode()} className="toggle-btn">
        Toggle Dark Mode (OOP State Management Demo)
      </button>

      <h1>Big O Notation Examples in JavaScript (OOP + React)</h1>

      {/* O(1) — Constant Time */}
      <section className="section">
        <h2>O(1) — Constant Time</h2>
        <p>Operations that take the same amount of time regardless of input size.</p>

        <details className="accordion">
          <summary>getFirstElement([10,20,30,40]) → <strong>{demoResults.firstElement}</strong></summary>
          <div className="explanation">
            <p>Array index access is always a single operation. No matter how large the array is, accessing arr[0] takes constant time.</p>
            <pre className="demo"><code>{`getFirstElement(arr) {
    return arr[0];
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>getUserAge("user123") → <strong>{demoResults.userAge}</strong></summary>
          <div className="explanation">
            <p>JavaScript objects act like hash tables. Looking up a property by key is average-case O(1) — one hash calculation and retrieval.</p>
            <pre className="demo"><code>{`getUserAge(userId) {
    const user = this.userDatabase[userId];
    return user ? user.age : null;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>isBanned("192.168.1.1") → <strong>{demoResults.banned.toString()}</strong></summary>
          <div className="explanation">
            <p>Set.has() uses internal hashing, so checking membership is constant time on average.</p>
            <pre className="demo"><code>{`isBanned(ip) {
    return this.bannedIPs.has(ip);
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>stackOperation push on [1,2,3,4,5] with 11 → <strong>{JSON.stringify(demoResults.stackPush)}</strong></summary>
          <div className="explanation">
            <p>Array push/pop at the end are amortized O(1). Occasional resizing is rare and averaged out.</p>
            <pre className="demo"><code>{`stackOperation(stack, operation, value = null) {
    const newStack = [...stack];
    if (operation === "push") {
        newStack.push(value);
        return newStack;
    } else if (operation === "pop") {
        return newStack.pop();
    }
    return newStack;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>calculateTax({"{amount:100, isLuxury:true, shipping:10}"}) → tax: <strong>{demoResults.tax.tax}</strong>, total: <strong>{demoResults.tax.total}</strong></summary>
          <div className="explanation">
            <p>A fixed sequence of arithmetic, conditionals, and property accesses — all constant operations combined still O(1).</p>
            <pre className="demo"><code>{`calculateTax(priceObj) {
    const basePrice = priceObj.amount;
    const rate = priceObj.isLuxury ? 0.20 : 0.10;
    const tax = basePrice * rate;
    const total = basePrice + tax + priceObj.shipping;
    return { tax: tax.toFixed(2), total: total.toFixed(2) };
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(log n) */}
      <section className="section">
        <h2>O(log n) — Logarithmic Time</h2>
        <p>Each step eliminates roughly half the remaining possibilities.</p>

        <details className="accordion">
          <summary>binarySearch(sorted array, target 7) → index <strong>{demoResults.binaryIndex}</strong></summary>
          <div className="explanation">
            <p>Classic binary search on a sorted array. It repeatedly divides the search space in half, leading to at most log₂(n) comparisons.</p>
            <pre className="demo"><code>{`binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>integerSquareRoot(69) → <strong>{demoResults.sqrt}</strong></summary>
          <div className="explanation">
            <p>Uses binary search over the range [1..n] to find the largest integer mid where mid² ≤ n. Halves the range each step → O(log n).</p>
            <pre className="demo"><code>{`integerSquareRoot(n) {
    if (n < 0) return -1;
    if (n === 0 || n === 1) return n;
    let left = 1;
    let right = n;
    let result = 0;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (mid <= n / mid) {
            result = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>fastPow(3, 6) → <strong>{demoResults.pow}</strong></summary>
          <div className="explanation">
            <p>Exponentiation by squaring: squares the base and halves the exponent each iteration. Reduces problem size logarithmically.</p>
            <pre className="demo"><code>{`fastPow(base, exponent) {
    if (exponent < 0) return NaN;
    let result = 1;
    let currentBase = base;
    while (exponent > 0) {
        if (exponent % 2 === 1) result *= currentBase;
        currentBase *= currentBase;
        exponent = Math.floor(exponent / 2);
    }
    return result;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>findPeak([17,33,26,11,55,111]) → index <strong>{demoResults.peakIndex}</strong></summary>
          <div className="explanation">
            <p>Binary-search-like approach on a unimodal (single peak) array. Compares mid with mid+1 to decide which half contains the peak.</p>
            <pre className="demo"><code>{`findPeak(arr) {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] < arr[mid + 1]) left = mid + 1;
        else right = mid;
    }
    return left;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>searchRotated rotated sorted array, target 7 → index <strong>{demoResults.rotatedIndex}</strong></summary>
          <div className="explanation">
            <p>Modified binary search for a rotated sorted array. Determines which half is properly sorted and narrows accordingly → still O(log n).</p>
            <pre className="demo"><code>{`searchRotated(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[left] <= arr[mid]) {
            if (arr[left] <= target && target < arr[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (arr[mid] < target && target <= arr[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(n) */}
      <section className="section">
        <h2>O(n) — Linear Time</h2>
        <p>Time grows proportionally with input size — typically one pass over the data.</p>

        <details className="accordion">
          <summary>linearSearch target 30 → index <strong>{demoResults.linearIndex}</strong></summary>
          <div className="explanation">
            <p>Worst case: checks every element once → exactly n comparisons.</p>
            <pre className="demo"><code>{`linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
    return -1;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>findMax → <strong>{demoResults.max}</strong></summary>
          <div className="explanation">
            <p>Single pass comparing each element to the current max → O(n) time, O(1) space.</p>
            <pre className="demo"><code>{`findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i];
    return max;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>findSum → <strong>{demoResults.sum}</strong></summary>
          <div className="explanation">
            <p>Accumulates a running total in one loop → O(n) time, O(1) space.</p>
            <pre className="demo"><code>{`findSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum += arr[i];
    return sum;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>reverseArray → <strong>{JSON.stringify(demoResults.reverse)}</strong></summary>
          <div className="explanation">
            <p>In-place swap from both ends toward the center → touches each element a constant number of times → O(n).</p>
            <pre className="demo"><code>{`reverseArray(arr) {
    const reversed = [...arr];
    let left = 0;
    let right = reversed.length - 1;
    while (left < right) {
        [reversed[left], reversed[right]] = [reversed[right], reversed[left]];
        left++;
        right--;
    }
    return reversed;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>countOccurrences(11) → <strong>{demoResults.count11}</strong></summary>
          <div className="explanation">
            <p>Single pass incrementing a counter when match is found → O(n).</p>
            <pre className="demo"><code>{`countOccurrences(arr, target) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) if (arr[i] === target) count++;
    return count;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>frequencyCounter → <strong>{JSON.stringify(demoResults.freq)}</strong></summary>
          <div className="explanation">
            <p>Builds a frequency map in one pass. Each element is processed once → O(n) time, O(n) space in worst case.</p>
            <pre className="demo"><code>{`frequencyCounter(arr) {
    const freq = {};
    for (let i = 0; i < arr.length; i++) {
        const val = arr[i];
        freq[val] = (freq[val] || 0) + 1;
    }
    return freq;
}`}</code></pre>
          </div>
        </details>

        <details className="accordion">
          <summary>toUpperCase("Hello World") → <strong>{demoResults.upper}</strong></summary>
          <div className="explanation">
            <p>Strings are immutable, so we build a new string character-by-character → O(n) time and space.</p>
            <pre className="demo"><code>{`toUpperCase(str) {
    let result = '';
    for (let i = 0; i < str.length; i++) result += str[i].toUpperCase();
    return result;
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(n log n) */}
      <section className="section">
        <h2>O(n log n) — Linearithmic Time</h2>
        <p>Efficient sorting: divide-and-conquer with logarithmic depth.</p>

        <details className="accordion">
          <summary>sortArray([5,3,8,4,2]) → <strong>{JSON.stringify(demoResults.sorted)}</strong></summary>
          <div className="explanation">
            <p>Built-in Array.sort() (Timsort in V8) guarantees O(n log n) in worst case. Efficient and stable.</p>
            <pre className="demo"><code>{`sortArray(arr) {
    return [...arr].sort((a, b) => a - b);
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(n²) */}
      <section className="section">
        <h2>O(n²) — Quadratic Time</h2>
        <p>Nested loops over the input.</p>

        <details className="accordion">
          <summary>bubbleSort([5,3,8,4,2]) → <strong>{JSON.stringify(demoResults.bubble)}</strong></summary>
          <div className="explanation">
            <p>Repeatedly compares and swaps adjacent elements. Outer loop n times, inner loop ~n times → O(n²) comparisons/swaps.</p>
            <pre className="demo"><code>{`bubbleSort(arr) {
    const sorted = [...arr];
    const n = sorted.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (sorted[j] > sorted[j + 1]) [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
        }
    }
    return sorted;
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(2ⁿ) */}
      <section className="section">
        <h2>O(2ⁿ) — Exponential Time</h2>
        <p>Problem size doubles with each recursive call.</p>

        <details className="accordion">
          <summary>fibonacciExponential(10) → <strong>{demoResults.fib}</strong></summary>
          <div className="explanation">
            <p>Naive recursion creates a binary tree of calls. Number of calls roughly doubles per level → exponential growth. (Avoid for large n!)</p>
            <pre className="demo"><code>{`fibonacciExponential(n) {
    if (n <= 1) return n;
    return this.fibonacciExponential(n - 1) + this.fibonacciExponential(n - 2);
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* O(n!) */}
      <section className="section">
        <h2>O(n!) — Factorial Time</h2>
        <p>Generates all possible orderings — grows extremely fast.</p>

        <details className="accordion">
          <summary>permutations([1,2,3]).length → <strong>{demoResults.permsLength}</strong></summary>
          <div className="explanation">
            <p>Heap's algorithm recursively generates every permutation. There are n! permutations, so time is factorial.</p>
            <pre className="demo"><code>{`permutations(arr) {
    const result = [];
    const heapPermute = (a, n = a.length) => {
        if (n === 1) {
            result.push([...a]);
            return;
        }
        for (let i = 0; i < n; i++) {
            heapPermute(a, n - 1);
            if (n % 2 === 1) [a[0], a[n - 1]] = [a[n - 1], a[0]];
            else [a[i], a[n - 1]] = [a[n - 1], a[i]];
        }
    };
    heapPermute([...arr]);
    return result;
}`}</code></pre>
          </div>
        </details>
      </section>

      {/* Summary Table */}
      <h2>Summary Table</h2>
      <table>
        <thead>
          <tr><th>Big O</th><th>Name</th><th>Typical Examples</th><th>Growth (n=100)</th></tr>
        </thead>
        <tbody>
          <tr><td>O(1)</td><td>Constant</td><td>Array/Object access</td><td>1 operation</td></tr>
          <tr><td>O(log n)</td><td>Logarithmic</td><td>Binary search</td><td>~7 operations</td></tr>
          <tr><td>O(n)</td><td>Linear</td><td>Single pass</td><td>100 operations</td></tr>
          <tr><td>O(n log n)</td><td>Linearithmic</td><td>Efficient sorting</td><td>~664 operations</td></tr>
          <tr><td>O(n²)</td><td>Quadratic</td><td>Nested loops</td><td>10,000 operations</td></tr>
          <tr><td>O(2ⁿ)</td><td>Exponential</td><td>Naive recursion</td><td>~1.27×10³⁰ operations</td></tr>
          <tr><td>O(n!)</td><td>Factorial</td><td>Permutations</td><td>~9.33×10¹⁵⁷ operations</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;