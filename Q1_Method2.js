function printPattern(n) {
    let i = 1;
    while (i <= n) {
        let j = i;
        let row = "";
        while (j >= 1) {
            row += j;
            j--;
        }
        console.log(row);
        i++;
    }
}
printPattern(5);