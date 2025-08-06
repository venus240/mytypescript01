let data1 : number
data1 = 20

let data2 : string
data2 = 'aaa'
data2 = "bbb"
data2 = 'ccc'

let data3 : boolean
data3 = true
data3 = false

let data4 : string[] = []
data4[0] = 'xxx'
data4[1] = 'yyy'
data4[2] = 'yyy'

let data5 : (string | number | boolean)[] = []
data5[0] = 200  
data5[1] = 'Hello'
data5[1] = true

let data6 : number[] = [10, 20, 30, 40]

let data7 : {
    name : string,
    age : number,
    salary : number
}

data7  = {
    name : 'John',
    age : 30,
    salary : 50000.000
}

console.log(data7.name)
console.log(data7.age)
console.log(data7.salary)