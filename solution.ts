
// Problem 1
const numArr:number[] = [1, 2, 3, 4, 5, 6]

const filterEvenNumbers = (numArr:number[]):number[]=> {
    return [...new Set(numArr)]
}


// Problem 2


const reverseString = (text:string):string=>{
    return text.split('').reverse().join('')
}

//Problem 3

type StringOrNumber = string | number
const checkType = (arg: StringOrNumber) => {
 if(typeof arg === 'number'){
    return "Number"
 }else{
    return "String"
 }
}


const getProperty = <X> (obj:X, key:keyof X)=> {
    return obj[key]
}


//Problem 5:

interface Book {
 title: string, 
 author: string,
 publishedYear: number,
}

function toggleReadStatus(book: Book) {
  return {
    ...book,isRead:true,
  };
}


// Problem 6

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((num) => arr2.includes(num));
}