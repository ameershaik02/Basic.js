function countWords(sentence) {
    let result = ((sentence.split(" ")).length);
    return result;
}
let count = countWords('html css javaScript');
console.log(count);      // 3