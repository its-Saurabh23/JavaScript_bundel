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



// function towSum(arr,target){
//     const mp = new Map();
//     for(let i =0;i<arr.length; i++){
//          const compliment = target-arr[i];
//          if(mp.has(compliment)){
//             return [mp.get(compliment),i]
//          }
//          mp.set(arr[i],i);
//     }
// }

// console.log(towSum([2,7,11,15],9));

// const nums = [1, 2, 3, 4];

// function finduplicate(nums){
//    const s1 = new Set(nums)
//     return s1.size === nums.length
// }
// console.log(finduplicate(nums));

// function containDuplicate(arr){
//     const st = new Set();

//     for(let it of arr){
//         if(st.has(it)){
//             return true;
//         }
//         st.add(it);
//     }
// }
// - #167 – Two Sum II (Two Pointers)
// - #49 – Group Anagrams
// - #128 – Longest Consecutive Sequence
// - #1 – Two Sum
// - #219 – Contains Duplicate II
// - #349 – Intersection of Two Arrays
// console.log(containDuplicate([1,2,3,4,4]));


// function maxProfit(arr){
//    let maxProfit = 0;
//    let minPrice = arr[0];
   
//    for(let price of arr){
//       minPrice = Math.min(minPrice,price);
//       const profit = price-minPrice;

//       maxProfit = Math.max(maxProfit,profit); 
//    }

//    return maxProfit;
// }
// console.log(maxProfit([7,1,5,3,6,4]));

// - #122 – Best Time to Buy and Sell Stock II
// - #125 – Valid Palindrome
// - #53 – Maximum Subarray



// function productEceptSelf(arr){
//      const result =  new Array(arr.length).fill(1);
//      let prefix = 1;
//      for(let i = 0; i<arr.length; i++){
//          result[i] = prefix;
//          prefix*=arr[i]; 
//      }
//      let suffix =1;

//      for(let i = arr.length-1; i>=0;i--){
//         result[i] *= suffix;
//         suffix *= arr[i];
//      }
//     return result;
// }

// Related questions:
// - #724 – Find Pivot Index
// - #560 – Subarray Sum Equals K
// - #303 – Range Sum Query – Immutable
// console.log(productEceptSelf([1,2,3,4]));


// function maxSubArray(arr){
//     let currenrtSum = arr[0];
//     let maximumsum = arr[0];
//     for(let i = 1;i<arr.length; i++){
         
//          currenrtSum = Math.max(arr[i],arr[i]+currenrtSum);

//          maximumsum = Math.max(maximumsum,currenrtSum);
//     }
//     return maximumsum;
// }



// console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));

