// // console.log("Hello, World!");

const  input = [2,3,-8,7,-1,2,3];

function maximumSubArraySum(input){
      
    let  currentSum = input[0];
    let  maximumnSum = input[0];

    for(let i =0; i<input.length; i++){
        currentSum = Math.max(input[i],input[i]+currentSum);
        maximumnSum = Math.max(currentSum,maximumnSum);
    }

    console.log(maximumnSum);
}

maximumSubArraySum(input)

// // // console.log("Hello, World!");

// const  input = [2,3,-8,7,-1,2,3];

// function maximumSubArraySum(input){
      
//     let  currentSum = input[0];
//     let  maximumnSum = input[0];

//     for(let i =0; i<input.length; i++){
//         currentSum = Math.max(input[i],input[i]+currentSum);
//         maximumnSum = Math.max(currentSum,maximumnSum);
//     }

//     console.log(maximumnSum);
// }

// maximumSubArraySum(input)

// const  input = [
//     {id:1,lable:"Aman"},
//     {id:1,lable:"Aman"},
//     {id:2,label:"Rahu"},
//     {id:2,label:"Rahu"},
//     {id:3,label:"Mohit"}
// ];

// const resut = [...new Map(input.map((it)=>[it.id,it])).values()];
// console.log(resut);

// primitive type 
//const input = [1,1,200];
//const res = (input)=>[...new Set(input)];
//console.log(res(input));


//Non primitive type
const  input = [
    {id:1,lable:"Aman"},
    {id:1,lable:"Aman"},
    {id:2,label:"Rahu"},
    {id:2,label:"Rahu"},
    {id:3,label:"Mohit"}
];

const ans  = (item)=>[...new Set(item.map((item)=>JSON.stringify(item)))].map((item)=>JSON.parse(item));
console.log(ans(input));
// function removeDuplicate(input){
//     let st = new Set;
//     let resutArr = [];

//    for(let item of input){
//           if(!st.has(item.id)){
//             st.add(item.id); 
//             resutArr.push(item)
//         }
//    } 
//    return resutArr;
// }  
// const res = removeDuplicate(input);
// console.log(res);
