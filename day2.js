// array declaration

var arr=[100,"hi",true,null];
console.log(arr);

// modifying
arr[4]="jj";
console.log(arr);

arr[2]="";
console.log(arr);

//adding an element in an array

arr.push(1000);
console.log(arr);

arr.unshift("frist");
console.log(arr);

//removing the elements

arr.pop();
console.log(arr);

arr.shift();
console.log(arr);

//lenght

var l=arr.length;
console.log(l);


//delete

var items=[10,5,1258];
delete items[1];
console.log(items);     //lenght same but element is deleted
console.log(items.length);

//slice --> adding at a specific index

let array=['hello',89,4.0,'as'];
array.splice(2,0,3);
console.log(array);

//concatenate

let arr1=[1,2];
let aa2=[45,9];

let combined=arr1.concat(aa2);
console.log(combined);



