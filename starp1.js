// star pattern 1
// for (let i=0;i<4;i++){
//     let row=" ";
//     for (let j=0; j<4;j++){
//         row= row + '*';
//     }
//     console.log(row);
// }
// STAR Pattren 2
// let n=5;
// for(let i=0; i<n; i++){
//     let row="";
//     for(let j=0; j<=i; j++){
//         row= row + "*";
//     }
//     console.log(row);
// }
// Star pattern 3
// for (let i=0;i<5;i++){
//     let row="";
//     for(let j=0;j<i+1;j++){
//         row=row+ (j+1);

//     }
//     console.log(row);
// } 
// Star Pattern 4
// let n=5;
// for (let i=0;i<n;i++){
//     let row="";
//     for ( let j=0;j<n-i;j++){
//         row= row + "*";
//     } console.log(row);
// }
// star pattern 5
// let n=5;
// for(let i=0;i<n;i++){
//     let row="";
//     for (let j=0;j<n-(i+1);j++){
//         row =row + " ";
//     }
//         for(let k=0;k<i+1;k++){
//             row =row + "*";
//         }
//     console.log(row);
// }
// toggling pattern 
let n=10;
let toggle=1;
for(let i=0;i<n;i++){
    let row="";
    for (let j=0;j<i+1;j++){
        row=row+toggle;
        if(toggle==1){
            toggle=0;
        }
        else {
                toggle=1;
            }
        }
        console.log(row);
    }
