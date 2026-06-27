const arr = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];
const unique = arr.reduce((result, item) => {
    if (!result.includes(item)) {
        result.push(item);}
    return result;
}, []);
console.log(unique);