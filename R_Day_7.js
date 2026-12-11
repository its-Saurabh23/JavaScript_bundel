const input = {
    1:"Rahul",
    2:"Amana",
    3:"Ankit",
    3:"Ankit",
    1:"Rahul"
}

const obj1 ={id:1,label:"Aman"}
const obj2 ={id:1,label:"Aman"}
// console.log(obj1 == obj2);


// const arrObject =[
//     {id:1,name:"Aman"},
//     {id:1,name:"Aman"},
//     {id:2,name:"Mohan"},
//     ]

const arrObject =[1,1,1,2,3];
const unique = [...new Set(arrObject)];
console.log(unique);





const result = Object.entries(input)?.map(([key,value])=>({
   id:key,
   name:value
}));

const newReult = [...new Map(result.map((it)=>[it.id,it])).values()];

// console.log("Contains duplicate ",result);
// console.log("Without duplicate ",newReult);

let arr=[1,2,3,4,5,6,6,1];

function findDuplicate(arr){
    let resultArr = [];
    let st = new Set();

    for(let i = 0;i<arr.length; i++){
        if(!st.has(arr[i])){
            resultArr.push(arr[i]);
            st.add(arr[i]);
        }
    }
    return resultArr;
}

const rs = findDuplicate(arr)
// console.log(rs); 

const st = new Set(arr)
// console.log(st)
