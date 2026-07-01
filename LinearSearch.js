
let arr=[10,20,30,50,40];
let target=50;

function linearSearch(){
     
     for(let i=0; i<arr.length; i++){
        if(arr[i]===target){
            return i;
        }
     }
     return -1
}
console.log(linearSearch())