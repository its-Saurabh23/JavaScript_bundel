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
