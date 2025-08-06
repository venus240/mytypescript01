//3. no parameter has return 
function funC() {
    console.log('Woo....')
    return ' I Love You'
}



// 4. have parameter has return 
function funD(n1: number, n2: number, n3: number): number {
    return n1 + n2 + n3;
}

console.log(funC())
let result = funD(10, 20, 30);
console.log(result)