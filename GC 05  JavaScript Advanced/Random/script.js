function processArray() {

    const input = document.getElementById("arrayInput").value;
    const arr = input.split(",").map(Number);

    if (arr.length === 0 || arr.some(isNaN)) {
        alert("Please enter valid numbers separated by commas");
        return;
    }

    // 1. Sum of elements
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    // 2. Binary conversion
    let binaryValues = arr.map(num => num.toString(2));

    // 3. Even & Odd numbers
    let even = [];
    let odd = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even.push(arr[i]);
        } else {
            odd.push(arr[i]);
        }
    }

    // 4. Max & Min (WITHOUT Math.max / Math.min)
    let max = arr[0];
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    // Display results
    document.getElementById("sum").innerText =
        "Sum of elements: " + sum;

    document.getElementById("binary").innerText =
        "Binary values: " + binaryValues.join(", ");

    document.getElementById("even").innerText =
        "Even numbers: " + (even.length ? even.join(", ") : "None");

    document.getElementById("odd").innerText =
        "Odd numbers: " + (odd.length ? odd.join(", ") : "None");

    document.getElementById("max").innerText =
        "Maximum number: " + max;

    document.getElementById("min").innerText =
        "Minimum number: " + min;
}
