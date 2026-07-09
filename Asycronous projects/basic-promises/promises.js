const promiseOne = new Promise((resolve, reject) => {

    const success = true;

    setTimeout(() => {

        if(success){
            resolve("Promise Resolved");
        }else{
            reject("Promise Rejected");
        }

    },3000);

});

promiseOne
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
});