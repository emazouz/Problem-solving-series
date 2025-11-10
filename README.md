# 🚀 Code Refactor & Troubleshooting

This repository is a personal log of coding challenges, with a focus on moving from a "first attempt" to a more efficient, robust, and readable solution. Each entry analyzes an initial solution, identifies its flaws, and documents the process of refactoring it.

## 🎯 About This Project

The goal isn't just to "pass the tests" but to understand the "why" behind better code. This repo explores the process of:

- Analyzing "brute force" or incomplete first attempts.
- Identifying logical flaws, performance bottlenecks, and unhandled edge cases.
- Refactoring code to be cleaner, more efficient, and more maintainable.
- Applying better algorithms, built-in methods (like `RegExp`, `Array.fill`), and state management.

---

## 💻 The Challenges

Here is a list of the challenges included in this series, along with the key refactoring insights.

### 1. Range Extraction

- **Problem**: Convert a sorted array of integers into a string of formatted ranges. A range is only valid if it spans at least 3 numbers.
- **Refactor Focus**: The initial solution had trouble with logic and handling the end of the array. The final solution implements a "stateful" iteration using a `tempRange` array. It correctly checks for a "break" in the sequence (or the end of the list) before deciding whether to format the temporary range as individual numbers (`"7,8"`) or a full range (`"3-5"`).

### 2. Numbers of Letters

- **Problem**: Given a number, spell out its digits ("one", "two"), find the length of that string, and repeat the process with the new length until a stable equilibrium ("four" -> 4) is reached.
- **Refactor Focus**: The initial solution used a fixed `for` loop, which only worked for specific inputs. The refactor replaced this with a dynamic `while` loop that continues running _until_ the equilibrium state (`value === "four"`) is met, ensuring it works for any input.

### 3. Bit March

- **Problem**: Create an array of "frames" showing a block of `n` bits "marching" across an 8-bit array.
- **Refactor Focus**: The initial solution was complex and required reversing the final result. The refactor simplified this to a single function. By calculating the correct `startPos` for each frame, we used `Array.fill()` to "stamp" the bit-block into a new array of zeros, building the frames in the correct order from the start.

### 4. Create Phone Number

- **Problem**: Format an array of 10 digits into a (xxx) xxx-xxxx phone number string.
- **Refactor Focus**: The initial solution used multiple `slice()` and `join()` calls, which is functional but verbose. The refactored solution is far more efficient and elegant, using a single `String.replace()` call with a Regular Expression (`RegExp`) and capturing groups (`$1`, `$2`, `$3`) to format the string in one pass.

### 5. Time Calculator (`past`)

- **Problem**: Convert a given time (hours, minutes, seconds) into the total number of milliseconds.
- **Refactor Focus**: The initial solution was over-engineered with unnecessary helper functions and `if` statements. The refactor simplified the entire problem into a single line of direct mathematical calculation, removing all conditional logic and making the code cleaner and faster.

---

## 🛠️ How to Use

Each challenge is contained in its own JavaScript file. You can run them directly using Node.js to see the output and test the different solutions.

```bash
# Example
node range-extraction.js
```
