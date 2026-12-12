// const result = arr.flat();
// console.log(result);

// console.log(arr.length);
// console.log(arr[2])

const arr = [1,2,[3,4],[6,7,[8,9]]];
function flattenArray(arr){
const result = [];
for(const item of arr){
    if(Array.isArray(item)){
        result.push(...flattenArray(item))
    }else{
        result.push(item);
    }
 }
  return result;
}
const result = flattenArray(arr);
console.log(result);

// for(let i= 0;i<arr.length; i++){
//     if(Array.isArray(arr[i])){
//        const nestedArray  = arr[i];
//        for(let i =0;i<nestedArray.length; i++){
//         result.push(nestedArray[i]);
//        }
//     }else{
//     result.push(arr[i]);
//     } 
// }


// const r  = [];
//  for(const item of arr){
//     if(Array.isArray(item)){
//       r.push(...item)
//     }else{
//       r.push(item);
//     }
//  }

// console.log(r);

// const r = arr.reduce((acc,curr)=>{
//     return acc.concat(curr);
// },[]);
// console.log(r);
 

// console.log(result);
// const a = [1,2,[6,7]];
// const b =[3,4];


