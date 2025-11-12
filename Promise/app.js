// promise

// let p1 = new Promise((resolve,reject)=>
// {
//     console.log("promise sended the request wait for it");
//     setTimeout(function()
//     {
//         let data = "i am data coming from backend";
//         let err = "not able to get the data";
//         // resolve(data); => when you not get the data then you return to catch
//         reject(err);
//     },2000)
// });
// p1.then(function(data)
// {
//     console.log(data);
// }).catch(function(err)
// {
//     console.log(err);
// })

// problem => async await fuction

// async function getData()
// {
//     try
//     {
//         let response = await fetch(`https://api.tvmaze.com/search/shows?q=girls`);
//         let data = await response.json();
//         return data;
//     }catch(err)
//     {
//         console.log(err);
//         throw err;
//     }
// }
// console.log(getData());

// spread operator // old way

// let arr = [10,20,30,40];
// let nums = [50,60,70];
// let ans = arr.concat(nums);
// console.log(ans);

// modern way

// let arr = [10,20,30,40];
// let num = [...arr,50,60,70];
// console.log(num);
// let obj1 = 
// {
//     name:"bigil",
//     age:18,
//     region:"tamilnadu"
// }
// let obj2 =
// {
//     ...obj1,
//     location:"salem"
// }
// console.log(obj2);

// array

// let fruits = ["apple","orange","mango"];
// console.log(fruits[0]);

// let [first,second,third,fourth = "banana"] = fruits;
// console.log(first);
// console.log(fourth);

// object

// let obj = 
// {
//     name:"rahul",
//     isMale:true
// }
// let {name,isMale,description} = obj;
// console.log(name);