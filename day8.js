/**
 * spread operator ( ... ) 2 operations --> 1.copy, 2.concatenate
 * rest operator   ( ... )
 * string method
 * destructing
 * array methods
 *   - map
 *   - filter
 *   - reduce
 */


//spread operator

// var arr=[10,20,30,40,50];
// console.log( ...arr);

var arr=[10,20,30,40,50];
var arr1=[0];
// console.log(0, ...arr);

console.log([...arr,...arr1]);


//object using spread operator


var mark={
    math:80,
    science:100,
};

var total={
    total:'100',
};

var value={
    ...mark,
    ...total,
};

console.log(value);



//rest operator

function add(a,b, ...d){
    console.log(a,b,d[1]);
    
}

add(10,20,30,40,50);


//string methods...


let str="    Hello World    ";
console.log(str.length);
console.log(str.toLowerCase());
console.log(str.toUpperCase());
// console.log(str.trim());
let str1=str.trim();
console.log(str1);


console.log(str.split(' '));
console.log(str.concat("Developer"));
console.log(str.replace("world" , "Developer"));
console.log(str.indexOf('o'));



//destructuring


// var [] = arr;
// var {} = obj;

var a1=[1,2,3,4,5,6];

var [a,b , ...d] =a1;
console.log(a+b , ...d);




let users={
    name:"sp",
    email:"sp@gmail.com",
    password:"sp@123",
    address:"chennai"
};


var { email,password} = users;
console.log(email,password);



//map --> return array of elements --> like as for loop


var arr3=[1,2,3,4,5];
var data=arr3.map((e) => {
    console.log(e)
   return e;
});

console.log(data);


//filter --> return array of elements

var filterData = arr3.filter((e) => e%2==0);
console.log(filterData);


//reducer

var reducer=arr3.reduce((accumulator,currentValue) => {
    console.log(accumulator,currentValue);
    return accumulator+currentValue;
    
});

console.log(reducer);


/***
 * 
 * js finished...........>>>>> SP
 */