// let name= [10,20,30];
// var obj ={
//     name:'john'
// }

// console.log(`Hello  ${name}`);

// let age= 18;
// const label = age >= 18 ? "Adult" : "Minor";
// console.log(label);


// if (age >=18){
//     console.log("True");
    
// }else{
//     console.log("false");
    
// }
// var name ="r"
// let name1 ="pradeep "
// const name2 ="surya";


// let name3 ="fghj"

// let name4= "dfghjk"


// console.log(name3 + name4);


// function add(a,b) {
//   return a+b;
// }
// add(3,7);

// function dumy(){

// }




// let arr= ["apple", "orange"];

// console.log(arr.length);
// console.log(arr.push("pineapple"));
// console.log(arr.length);



// console.log(arr[2]);



// let obj ={

//     name:"surya",
//     age: 90 ,

// }


// const head1 = document.getElementsByClassName("head-1");

// const head2 = document.getElementById("head-2");

// const tag = document.querySelectorAll(".head-1")

const count = document.getElementById("counter");

let value =0;

count.addEventListener("click", ()=>{

    value++;
    count.textContent =`Clicked ${value} times`;
    console.log(count
        
    );
    

})
