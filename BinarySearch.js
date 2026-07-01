
let arr=[10,20,30,40,50];

let target=40;

function BinarySearch(){

    let left=0;
    let right=arr.length-1

   while(left<right){

      let mid= Math.floor((right+left)/2);

      if(arr[mid]===target){
        return mid
      }
      else if(target<arr[mid]){
        right=mid+1
      }
    
      else{
        left=mid-1
      }
    
   }
   return -1
   
}
console.log(BinarySearch())