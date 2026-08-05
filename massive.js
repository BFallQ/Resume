
//Задание 1
const skills = ['HTML', 'CSS', 'JS', 'Git', 'Dom'];
skills.forEach((skill) => console.log(skill));

//Задание 2
const numbers = [3, 8, 12, 5, 20, 1];
const elevenNBigger = numbers.filter((number) => number > 10);
console.log(elevenNBigger);

//Задание 3
const students = [
    { name: 'Аня', grade: 4 },
    { name: 'Игорь', grade: 5 },
    { name: 'Оля', grade: 3 }
];
const names = students.map((student) => student.name);
console.log(names);
const excellentStudent = students.find((student) => student.grade === 5);
console.log(excellentStudent);

//Задание 4
const person = { name: 'Фёдор', age: 25, role: 'веб-разработчик' };

const { name, role } = person;
console.log(name); // Фёдор
console.log(role);  // 18
