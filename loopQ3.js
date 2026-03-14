//function that return the largest number in the array
function largestnum(arr){
    let largest = -Infinity;
    for(let i=0; i<arr.length; i++){
        if ( arr[i]>largest){
            largest=arr[i];
        }
    }
return largest; 
    
}
let arr=[-1,-3,-4,-5,20];
let result=largestnum(arr);
console.log(result);