//Write a function that returns the number of negative numbers un the array
function negativenum(arr){
    let count=0
    for(let i=0; i<arr.length; i++){
        if(arr[i]<0){
            count++;
        }
    }
        return count;
    }
let arr=[10,-1,-2,-3,-4,7,8];
let result = negativenum(arr);
console.log(result);