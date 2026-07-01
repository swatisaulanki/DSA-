
function outerFunction(){

    let count=0;

     function innerFunction(){
       
         count+=1;
         console.log(count)
     }
     return innerFunction
}
const store= outerFunction()
store()
store()