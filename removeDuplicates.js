
let arr=[1,2,3,4,5,5,6]

function removeDuplicate(){

     let uniquearr=[]

     for(let i=0; i<arr.length; i++){
        if(!uniquearr.includes(arr[i]))
          uniquearr.push(arr[i])
     }
     return uniquearr
}
console.log(removeDuplicate())