function printRow(num) {
    if (num === 0) return "";
    return num + printRow(num - 1);
}
function printPattern(n) {
    for (let i = 1; i <= n; i++) {
        console.log(printRow(i));
    }
}
printPattern(5);