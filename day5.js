//asyn, synch ,fetch,promises, exception handling



// console.log(fetch("https://dummyjson.com/users"));
//old method ---> then , catch

// new method --> asyn , await





    async function fetchData(){
try{

    const response = await fetch("https://dummyjson.com/usersfg");
    const data= await response.json();
    console.log(data.users[0].firstName);
    console.log(data.users[0].hair.type);
    console.log(data.users[0].address);
  
}
  
catch(error){
      console.log(`Internal Server ERROR!! ${error}`);
      
}
    }
fetchData();