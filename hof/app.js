// case1

// function A(B)
// {
//     console.log("i am inside A");
//     B();
// }
// function B()
// {
//     console.log("i am inside B");
// }
// A(B);

// case2

// function A()
// {
//     console.log("i am inside A");
//     function B()
//     {
//         return("i am inside B");
//     }
//     return B;
// }
// let newFun = A();
// console.log(newFun());