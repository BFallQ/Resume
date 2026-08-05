//Задание 1
const promiseData = fetch('https://catfact.ninja/fact');
console.log(promiseData);

//Задание 2
async function getFacts() {
    try {
        const response = await fetch('https://catfact.ninja/fact');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log('Что-то пошло не так', error);

    }
}
getFacts();

//Задание 3
const promiseUsers = fetch('https://jsonplaceholder.typicode.com/users');
console.log(promiseUsers);

async function getUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();

        const names = users.map((user) => user.name);
        console.log(names);

    } catch (error) {
        console.log('Что-то пошло не так', error);

    }
}
getUsers();



