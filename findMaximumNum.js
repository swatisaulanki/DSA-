
let arr=[10,200,30,40,50]


function findMaximumNum(){

     let max= arr[0]

       for(let i=0; i<arr.length; i++){

        if(arr[i]>max){
            max=arr[i]
        }
       }
       return max
}
console.log(findMaximumNum())