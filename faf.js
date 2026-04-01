function myFanctionA(n)//function defination
{//function body
  console.log('hello '+n+' how are you?');
}
myFanctionA('rahul');//function calling

let myFunctionC =(name) =>
{
   console.log('hello '+name+' how are you?');
}

myFunctionC('rahulkd')

let a = ["hello", "how"];
let b = [...a , "are"];
let c = [...b , "you"];
let d = [...c , "rahul"];
let e = [...d , " ? "]

let p = "";
for(i=0;i<e.length;i++){

  console.log(e[i]);
 p=p+e[i]+' ';

}
console.log(p);


let ans = Number(prompt("enter your age : "));

if (isNaN(ans)){
   console.log("wrong input ");

}
else if (ans>=18){
  console.log("you can vote");
   
}
else {
   console.log("you can't vote");
}