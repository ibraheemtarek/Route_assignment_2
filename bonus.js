/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
    let missingNum = 0;
    let currentNumber = 1;
    let i = 0;

    while (true) {
        if (i < arr.length && arr[i] === currentNumber) {
            i++;
        } else {
            missingNum++;
            if (missingNum === k) return currentNumber;
        }
        currentNumber++;
    }
};