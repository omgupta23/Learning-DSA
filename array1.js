// function remvoveduplicate(a){
//     let x=0;
//     for(let i=0;i<arr.length;i++){
//         if (a[i]>a[x]){
//             x=x+1;
//             a[x]=a[i];
//         }
//     }
// return a;
// }
let arr = [1, 2, 3, 2, 4, 1, 5];
let uniqueArr = [new Set(arr)];
console.log(uniqueArr); // [1, 2, 3, 4, 5]


// let res=remvoveduplicate(arr);
// console.log(res);
