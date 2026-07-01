
let arr=[2,4,6,8,5,7]

function printOdd(){
    let pad=[]
      for(let i=0;i<arr.length; i++){

        if(arr[i]%2==0){
          pad.push(arr[i])
        }
      }
      return pad
}
console.log(printOdd())