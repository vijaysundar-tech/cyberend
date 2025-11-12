// problem statement

// let userDetails =
// {
//     name: "vijay",
//     age: 18,
//     isMale: true
// }
// let printDetails = function(state)
//     {
//         return(`my name is ${this.name} and my state is ${state}`);
//     }
// console.log(userDetails.printDetails());

// call
// console.log(printDetails.call(userDetails,"delhi"));

// apply
// console.log(printDetails.apply(userDetails,["delhi"]));

//bind
// let newfun = printDetails.bind(userDetails,"delhi");
// console.log(newfun());

// let userDetails1 =
// {
//     name: "vetri",
//     age: 18,
//     isMale: true    
// }
// console.log(printDetails.call(userDetails1));

// object.create()

// let vehicleTemplate =
// {
//     start: function()
//     {
//         console.log("start the car");
//     },
//     stop: function()
//     {
//         console.log("stop the car");
//     }
// }
// let car = Object.create(vehicleTemplate);
// car.start();
// car.stop();