// let b = 40;
// const c =30;
// if(true){
//     var a=10;
//     let b=20;
//     const c=30;
//     console.log(b);
// }
// console.log(a);
// console.log(b);
// console.log(c);

// var a = 10;
// var b = "Red";
// var c;
// var d = null;
// var e = true;
// var arr = [10,20,30];
// var obj ={
//     name:"Gayathri",
//     dept:"DS"
// }
// console.log(typeof a);
// console.log(typeof b);
// console.log(typeof c);
// console.log(typeof d);
// console.log(typeof e);
// console.log(typeof arr);
// console.log(typeof obj);

// function add(){
//     console.log(10+20);
// }
// add();

// const add = () => {
//     console.log(10+20);
// }
// add();

// var name = "Gayathri";
// var message = `Hello ${name}`;
// console.log(message);

//Spread operator
// var arr =[10,20,30];
// var arr2 =[...arr,40,50];
// console.log(arr2);

// var [m1,m2,m3]= [90,99,100];
// console.log(m1);
// console.log(m2);
// console.log(m3);
// var {name,dept}={
//     name:"Gayathri",
//     dept:"DS"
// }
// console.log(name);
// console.log(dept);

// var arr =[10,20,30];
// for(var a of arr){
//     console.log(a);
// }
// for (var  a in arr){
//     console.log(a);
// }

// var a =10;
// var b =20;
// console.log(10 == "20");
// console.log(10 === "10");
// console.log(10 !== "20");
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);

var arr =[1,2,3,4,5];
//var result = arr.map((val)=>val*2);
//var result = arr.filter((val)=>val%2===0);
var result =arr.reduce((tot,val)=>tot+val,0);
console.log(arr);
console.log(result) ; 