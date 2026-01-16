function arrayInfo(arr) {
    let length = arr.length;
    let first = arr[0];
    let last = arr[arr.length - 1];
    let isEmpty = arr.length === 0;

    return {
        length,
        first,
        last,
        isEmpty
    };
}

console.log(arrayInfo([10, 20, 30, 40]));     // { length: 4, first: 10, last: 40, isEmpty: false }
console.log(arrayInfo([5]));                 // { length: 1, first: 5, last: 5, isEmpty: false }
console.log(arrayInfo([]));                 // { length: 0, first: undefined, last: undefined, isEmpty: true }