function Ispallindrome(n){
    if (n<0) return false;
    let ncopy=n;
    let rev=0;
    while(n>0){
        //Numeber Revers find last number
        let rem  =n%10; 
        rev=rev*10 + rem ;
        //Remvoe Last Number From Given Number
        n=Math.floor(n/10);
    }
    return ncopy===rev;
}
let n=1221;
let res=Ispallindrome(n);
console.log(res);