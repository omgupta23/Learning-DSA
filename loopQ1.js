//Write a function that searches for an element in an array and returns the index of that element
function searchelement(arr,x){
    for(let i=0; i<arr.length; i++){
        if(arr[i]==x){
            return i;
        }
    } 
    return -1;
}
let arr=[10,20,30,40,50];
let result= searchelement(arr,60);
console.log(result);