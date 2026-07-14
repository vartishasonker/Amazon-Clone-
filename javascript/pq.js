/*let Data = "secret information";
class user {
    constructor(name,email){
        this.name = name;
        this.email = email;
    }
    viewData(){
        console.log("data=",Data);
    }
};
class Admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        Data ="some new value";
    }
}
let stu1 = new user("richa","richa@email.com");
let stu2 = new user("vartisha","vart@email.com");
let teach1 = new user("chitra","chit@email.com");
let teach2 = new user("shaili","shall@email.com");*/

//errors

/*let a = 4;
let b = 5;
console.log(a+b);
console.log(a+b);
try{
console.log(a+c);
} catch (err){
console.log(err);
}

console.log(a+b);*/

//async-await

/*function hello(){
    console.log("hello");
}
setTimeout(hello,5000);*/

//calculator

/*function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumCallback){
sumCallback(a,b);
}
calculator(1,5,(a,b)=>{
    console.log(a+b);
})*/

//callbackhell

/*function getData(dataId,getNextData){
    setTimeout(()=>{
        console.log("data",dataId);
        if(getNextData){
getNextData();
        }
        
    },2000);
}
getData(1,()=>{
    console.log("getting data 2.....");
getData(2,()=>{
    console.log("getting data 3....");
    getData(3,()=>{
        console.log("getting data 4....");
        getData(4,()=>{
            console.log("getting data 5....");
            getData(5);
        });
    });
});
});*/

//promises

/*let promise = new Promise((resolve,reject)=>{
console.log("i am a promise");
reject("error");
});*/

/*const getPromise =()=>{
    return new Promise((resolve,reject)=>{
        console.log("iam a promise");
        resolve("sucess");
    });
};let promise = getPromise();
promise.then(()=>{
console.log("promise fullfilled")
});
/*function getData(dataId,getNextData){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("sucess");
        if(getNextData){
getNextData();
        }
        
    },5000);
});
};

function asyncfunc1() {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data1");
            resolve("sucess");
        },4000);
    });
};
function asyncfunc2() {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data1");
            resolve("sucess");
        },4000);
    });
};
console.log("fetching the data1...");
let p1 =asyncfunc1();
p1.then((res)=>{
console.log(res);
console.log("fetching the data2...");
let p2 =asyncfunc2();
p2.then((res)=>{
console.log(res);
});
});*/


/*function getData(dataId){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },2000);
});
};

//promise chain

console.log("fetching the data1...");
getData(1)
.then((res)=>{
    console.log("fetching the data2...");
    return getData(2);
})
.then((res)=>{
    console.log("fetching the data3...");
    return getData(3);
})
.then((res)=>{
    console.log(res);
});*/

//async await

/*function api(){
    return new Promise((resolve,rejct)=>{
        setTimeout(()=>{
            console.log("weather data");
            resolve(200);
        },2000);
    });
}
async function getWeather() {
    await api();
    await api();
}*/
/*function getData(dataId){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },2000);
});
};

async function getAllData(){
    await getData(1);
    await getData(2);
    await getData(3);
}
{async function  getAlldata(){
    console.log("data 1");
    await getData(1);
    console.log("data 2");
    await getData(2);
    console.log("data 3");
    await getData(3);
}}{};*/


                    //fetch api

/*const URL ="https://cat-fact.herokuapp.com/facts";
const getFacts = async()=>{
let Response = fetch(URL);
console.log(Response.status);           
};*/


