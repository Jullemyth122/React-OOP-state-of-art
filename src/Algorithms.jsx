class Algorithms {
    constructor() {
        this.userDatabase = {
            "user123": { name: "Alice", age: 30 },
            "user456": { name: "Bob", age: 25 }
        };
        this.bannedIPs = new Set(["192.168.1.1", "10.0.0.5", "172.16.0.1"]);
    }

    getFirstElement(arr) {
        return arr[0];
    }

    getUserAge(userId) {
        const user = this.userDatabase[userId];
        return user ? user.age : null;
    }

    isBanned(ip) {
        return this.bannedIPs.has(ip);
    }

    stackOperation(stack, operation, value = null) {
        const newStack = [...stack];
        if (operation === "push") {
            newStack.push(value);
            return newStack;
        } else if (operation === "pop") {
            return newStack.pop();
        }
        return newStack;
    }

    calculateTax(priceObj) {
        const basePrice = priceObj.amount;
        const rate = priceObj.isLuxury ? 0.20 : 0.10;
        const tax = basePrice * rate;
        const total = basePrice + tax + priceObj.shipping;
        return { tax: tax.toFixed(2), total: total.toFixed(2) };
    }

    binarySearch(arr, target) {
        let left = 0;
        let right = arr.length - 1;
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (arr[mid] === target) return mid;
            if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    integerSquareRoot(n) {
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
    }

    fastPow(base, exponent) {
        if (exponent < 0) return NaN;
        let result = 1;
        let currentBase = base;
        while (exponent > 0) {
            if (exponent % 2 === 1) result *= currentBase;
            currentBase *= currentBase;
            exponent = Math.floor(exponent / 2);
        }
        return result;
    }

    findPeak(arr) {
        let left = 0;
        let right = arr.length - 1;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (arr[mid] < arr[mid + 1]) left = mid + 1;
            else right = mid;
        }
        return left;
    }

    searchRotated(arr, target) {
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
    }

    linearSearch(arr, target) {
        for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
        return -1;
    }

    findMax(arr) {
        let max = arr[0];
        for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i];
        return max;
    }

    findSum(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) sum += arr[i];
        return sum;
    }

    reverseArray(arr) {
        const reversed = [...arr];
        let left = 0;
        let right = reversed.length - 1;
        while (left < right) {
            [reversed[left], reversed[right]] = [reversed[right], reversed[left]];
            left++;
            right--;
        }
        return reversed;
    }

    countOccurrences(arr, target) {
        let count = 0;
        for (let i = 0; i < arr.length; i++) if (arr[i] === target) count++;
        return count;
    }

    reverseArrayCopy(arr) {
        return [...arr].reverse();
    }

    reverseArrayNew(arr) {
        const reversed = [];
        for (let i = arr.length - 1; i >= 0; i--) reversed.push(arr[i]);
        return reversed;
    }

    frequencyCounter(arr) {
        const freq = {};
        for (let i = 0; i < arr.length; i++) {
            const val = arr[i];
            freq[val] = (freq[val] || 0) + 1;
        }
        return freq;
    }

    toUpperCase(str) {
        let result = '';
        for (let i = 0; i < str.length; i++) result += str[i].toUpperCase();
        return result;
    }

    sortArray(arr) {
        return [...arr].sort((a, b) => a - b);
    }

    mergeSort(arr) {
        if (arr.length <= 1) return [...arr];
        const mid = Math.floor(arr.length / 2);
        const left = this.mergeSort(arr.slice(0, mid));
        const right = this.mergeSort(arr.slice(mid));
        return this._merge(left, right);
    }

    _merge(left, right) {
        const result = [];
        let i = 0, j = 0;
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) result.push(left[i++]);
            else result.push(right[j++]);
        }
        return result.concat(left.slice(i)).concat(right.slice(j));
    }

    bubbleSort(arr) {
        const sorted = [...arr];
        const n = sorted.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (sorted[j] > sorted[j + 1]) [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
            }
        }
        return sorted;
    }

    fibonacciExponential(n) {
        if (n <= 1) return n;
        return this.fibonacciExponential(n - 1) + this.fibonacciExponential(n - 2);
    }

    permutations(arr) {
        const result = [];
        const heapPermute = (a, n = a.length) => {
            if (n === 1) {
                result.push([...a]);
                return;
            }
            for (let i = 0; i < n; i++) {
                heapPermute(a, n - 1);
                if (n % 2 === 1) [a[0], a[n - 1]] = [a[n - 1], a[0]];
                else[a[i], a[n - 1]] = [a[n - 1], a[i]];
            }
        };
        heapPermute([...arr]);
        return result;
    }
}

export const algorithms = new Algorithms();