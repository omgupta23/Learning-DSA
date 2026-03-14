function MaxProfit(prices){
    let maxprofit=0;
    for(let i=0;i<prices.length;i++){
        for(let j=i+1;j<prices.length;j++){
            if(prices[j]-prices[i]>maxprofit){
                maxprofit=prices[j]-prices[i];
            }
        }
    }
    return maxprofit;
}
let prices=[7,1,5,6,3,8,4];
let res=MaxProfit(prices);
console.log(res);