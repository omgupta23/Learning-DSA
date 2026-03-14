function reversearraystring(a){
    let len=a.length;
    let halflen=Math.floor(len/2);
    for(let i=0;i<halflen;i++){
        //swap fisrt half ko last half se
        let temp=a[i];
        a[i]=a[len-1-i];
        a[len-1-i]=temp;
    }
return a;
}
let a=["o","m","g","u","p","t","a"];
res=reversearraystring(a);
console.log(res);