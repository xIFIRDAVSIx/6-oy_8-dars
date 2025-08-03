"use strict";
/// 1 \\\
//• 1
// function returnFunc(a:any):any {
//     return a
// }
// console.log(returnFunc([1, 2, 3]));
//• 2
// function returnFirst(a:any[]):any {
//     return a[0]
// }
// console.log(returnFirst([1, 2, 3]));
//• 3
// function returnEnd(a:any[]):any {
//     return a[a.length - 1]
// }
// console.log(returnEnd([1, 2, 3]));
//• 4
// interface UserTypes{
//   key: number;
//   value: string;
// }
// const user: UserTypes = {
//     key: 123,
//     value: "qwerty"
// }
// console.log(user);
//• 5
// function getLength(a: any): any {
//   if (a !== null && typeof a.length === 'number') {
//     return a
//   }
//   return "length ishlamaydi";
// }
// console.log(getLength('123'));
//• 6
// const numbers: number[] = [7, 3, 42, 19, 88, 5];
// function minNumber(num:number[]): number {
//     return num.sort((a, b) => a - b)[0]
// }
// console.log(minNumber(numbers));
/// 2 \\\
//• 1
// function objects<T, U>(obj1: T, obj2: U): T & U {
//     return { ...obj1, ...obj2 };
// }
// const user = { name: "Ali", age: 25 };
// const job = { title: "Developer", salary: 5000 };
// const res = objects(user, job);
// console.log(res);
//• 2
// function sortArray(arr: number[] | string[]) {
//   if (typeof arr[0] === "number") {
//     return (arr as number[]).sort((a, b) => a - b);
//   } else {
//     return (arr as string[]).sort((a, b) => a.localeCompare(b));
//   }
// }
// const numbers = [5, 2, 9, 1, 3];
// const strings = ["banana", "apple", "cherry"];
// console.log(sortArray(strings));
//• 5
// function func<T extends number | string>(a: T) {
//   return a
// }
// console.log(func(12));
// console.log(func('123'));
//• 6
// function doubleArray(arr:any[]): any {
//     return [...new Set(arr)]
// }
// const arr = [1, 2, 2, 3, 4, 4];
// console.log(doubleArray(arr));
/// 3 \\\
//• 3
// function group<T>(arr: T[], key: keyof T) {
//   const result: { [key: string]: T[] } = {}
//   for (const item of arr) {
//     const groupKey = String(item[key])
//     if (!result[groupKey]) {
//       result[groupKey] = [];
//     }
//     result[groupKey].push(item)
//   }
//   return result
// }
// const users = [
//   { name: "Ali", role: "admin" },
//   { name: "Vali", role: "user" },
//   { name: "Hasan", role: "admin" }
// ]
// console.log(group(users, "role"));
//• 4
// function joinFunc<K extends string, V>(keys: K[], values: V[]) {
//     const result: any = {}
//     for (let i = 0; i < keys.length; i++) {
//         result[keys[i]] = values[i]
//     }
//     return result
// }
// const keys = ["name", "age"];
// const values = ["Ali", 25];
// console.log(joinFunc(keys, values));
//• 5
// function createLimitedArray(maxLength: number) {
//     const items: any[] = []
//     return function add(item: any) {
//         if (items.length >= maxLength) {
//             return "Maksimal uzunlikdan oshib ketdi!"
//         }
//         items.push(item);
//         return items;
//     };
// }
// const addToArray = createLimitedArray(2);
// console.log(addToArray(1));
// console.log(addToArray(2));
// console.log(addToArray(3));
/// 4 \\\ Qo`shimcha
//• 3
// function filterByType(arr: any[], type: string): any {
//   return arr.filter(item => typeof item === type);
// }
// const data = [7, "hello", true, 66, "world", false];
// console.log(filterByType(data, "string"));
// console.log(filterByType(data, "number"));
// console.log(filterByType(data, "boolean"));
//• 4
// function uniqueArray<T>(arr: T[]): T[] {
//   return [...new Set(arr)]
// }
// console.log(uniqueArray([1, 2, 2, 3, 4, 4]));
// console.log(uniqueArray(["apple", "banana", "apple", "cherry"]));
//• 5
class KeyValue {
    constructor() {
        this.data = {};
    }
    set(key, value) {
        this.data[key] = value;
    }
    get(key) {
        return this.data[key];
    }
    getAll() {
        return this.data;
    }
}
const data = new KeyValue();
data.set("apple", 5);
data.set("banana", 10);
console.log(data.get("banana"));
console.log(data.getAll());
