
let arr=[1,2,3]

function maxSubArray(){

  let res=0
     for(let i=0; i<arr.length; i++){
     let currentMax=0
       for(let j=0; j<arr.length; j++){
        currentMax= Math.max(currentMax, arr[j])
           res+=currentMax
       }
     }
     return res
}
console.log(maxSubArray())