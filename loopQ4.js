//Finding second largest elemnet in the array
function secondlargest(arr){
    if(arr.length<2){
        return null;
    }
    let firstlargest=-Infinity;
    let secondlargest=-Infinity;
    for(let i=0; i<arr.length; i++){
        if(arr[i]>firstlargest){
            secondlargest=firstlargest;
            firstlargest=arr[i];
        } else if(arr[i]>secondlargest && arr[i]!=firstlargest ){
            secondlargest=arr[i];
        }
    }
return secondlargest;
}
let arr=[4,9,0,2,9,8,7,1];
let res=secondlargest(arr);
console.log(res);