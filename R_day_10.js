function removeDuplicates(input){
    if(input.length ==0)return 0;
     let j = 0;
    for(let i= 1;i<input.length; i++){
        if(input[i] !== input[j]){
            j++;
            input[j] = input[i];
        }
    }
    return j+1;
}
const nums = [1, 1, 2, 2, 3];
const k = removeDuplicates(nums);
console.log(k) // aftet this index we are getting removeDuplicates
console.log(nums.slice(0,k));


// const nums = [0, 1, 0, 3, 12];

// function moveZerosTwoPointerApporach(input){
//      let j = 0;
//      for(let i=0;i<input.length; i++){
//         if(input[i] !== 0){
//             // swap 
//             [input[i],input[j]] = [input[j],input[i]];
//             j++;
//         }
//      }
//        return input;
// }
// console.log(moveZerosTwoPointerApporach([0, 1, 0, 3, 12]));

// function moveZerosInplace(input){
//     let insert = 0;
//     for(let i=0;i<input.length; i++){
//         if(input[i]!== 0){
//             input[insert] = input[i];
//             insert++;
//         }
//     }

//     while(insert<input.length){
//         input[insert] = 0;
//         insert++;
//     }
//     return input
// };
// console.log(moveZerosInplace(nums));   
// O(n) -Time complexit
// O(1)- No Memory.



// function moveZeros(input){
//     const  ResultArray = new Array(input.length).fill(0);

//     let insetPostion = 0;
//     for(let i =0;i<input.length;i++){
//         console.log(input[i]);
//         if(input[i] !== 0 ){
//             // console.log("Non zero",input[i]);
//           ResultArray[insetPostion] = input[i];
//           insetPostion++;
//         }
//     }
//     return ResultArray;
// }

// const rs = moveZeros(nums);
// console.log(rs);
