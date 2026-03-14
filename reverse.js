function Isrevesre(n){
    let ncopy=n;
    let rev=0;
    n=Math.abs(n);

    while(n>0){
        let rem=n%10;
        rev=rev*10 + rem ;
        n=Math.floor(n/10);
    }
    return (ncopy<0)? -rev: rev;
}
let n=-123;
let res=Isrevesre(n);
console.log(res);