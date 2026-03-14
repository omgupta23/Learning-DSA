function removeelement(a,val){
    let x=0;
    for(let i=0;i<a.length;i++){
        if(a[i]!=val){
            a[x]=a[i];
            x++;
        }
    }
    return a;
}
let val=3;
let a=[3,2,1,5,3,4,8,3];
let res=removeelement(a,val);
console.log(res);