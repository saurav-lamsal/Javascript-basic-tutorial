console.log("hello");
//Promise--> asynchronous operation handle {object}
// 1. pending --> new promise
// 2. fulfilled --> promise sucess (resolve, .then)
// 3. rejected --> promise error (reject, catch)

const fetchData = new Promise((resolve, reject) => {
  const success = false;
  if (success) {
    resolve("Successfull!!!");
  } else {
    reject("Opps sorry!!");
  }
});

fetchData
  .then((result) => console.log(result))
  .catch((err) => console.log(err));

//async/await
//async --> declares asynchronous function, which returns promise
//await --> waits for the promise to be resolved

const fetchDatas = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data is fetched!!!"), 2000); // asynchronous operation
  });
};

const getData = async () => {
  // asynchronous function
  try {
    const result = await fetchDatas();
    console.log(result);
    console.log("there>>");
  } catch (err) {
    console.log(err);
  }
}; //arrow function

getData();


