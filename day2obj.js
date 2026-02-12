var obj={
    name:"sivaperumal",
    age:18,
    friends:[1,2,3,4],
    things:{mobile : "vivo", laptop:"hp"},



};

obj.year="2026";
obj.name="sp";          // add
obj.age=19;

obj.friends[0]=0;

obj.things['laptop']="dell";             // modifying


delete obj.age;

delete obj.friends[3];

delete obj.things['mobile'];              // delete

console.log(obj.things);

console.log(obj);

//function

function add( a,  b){
    var c=a+b;
    console.log(c);
    
}

add(10,5);


// arrow fn

// var add=()=>{
//     console.log("Hi Dsp");
// }

// add();


// call back function

var add= (b)=>{
     console.log(b());
     
}

add(()=>{
    console.log("i am call back fn");
    
});



