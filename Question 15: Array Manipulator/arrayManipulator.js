function arrayOperations(arr1, arr2) {
    let arr = (arr1.concat(arr2));
    let combinedString = arr.join(",")
    let length = arr.length;
    let include = arr.includes('Apple');
    return {
        include,
        arr,
        length,
        combinedString,
    };
}
let array = arrayOperations(['Apple', 'Banana'], ['Mango', 'Orange']);              
console.log('combined:', array.arr)
console.log('combinedString:', array.combinedString);
console.log('hasApple:', array.include);
console.log('length:', array.length);



/* output :

'combined:' [ 'Apple', 'Banana', 'Mango', 'Orange' ]
'combinedString:' 'Apple,Banana,Mango,Orange'
'hasApple:' true
'length:' 4
*/