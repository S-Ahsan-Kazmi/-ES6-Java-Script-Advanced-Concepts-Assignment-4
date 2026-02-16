// Section 1: call, apply & bind (Context Control)

// Task 1.1 – Losing and Fixing this

const nameUser = {
  name: "Syed Ahsan Kazmi",
  sayName() {
    console.log("Name:", this.name);
  }
};
nameUser.sayName(); 

const fn = nameUser.sayName;
fn(); 


fn.call(nameUser); 

// Task 1.2 – call vs apply (Argument Handling)

function showDetails(name, age, city) {
  console.log("Name:", name, "| Age:", age, "| City:", city);
}

showDetails.call(null, "Ahsan", 22, "Karachi");

showDetails.apply(null, ["Mohsin", 25, "Lahore"]);

showDetails.call(null, "Owais", 20);

showDetails.apply(null, ["Salman", 30, "Islamabad", "Extra"]);

// Task 1.3 – bind and Delayed Execution (Hard)

const user = {
  name: "Ahsan",
  showName() {
    console.log("Name:", this.name);
  }
};

setTimeout(user.showName, 1000);

const boundShowName = user.showName.bind(user);

setTimeout(boundShowName, 2000);

// Section 2: Closures (Memory & Scope)

// Task 2.1 – Closure Proof

function counter() {
  let count = 0; 
return function () {
    count++;
    console.log("count value", count);
  };
}
const myCounter = counter();
myCounter();
myCounter();
myCounter();

// Task 2.2 – Independent Closures


function createCounter() {
  let count = 0;
return function () {
    count++;
    console.log("counter value", count);
  }
}
const counter1 = createCounter();
const counter2 = createCounter();
counter1()
counter1()
counter2()
counter2()

// Section 3: OOP with JavaScript


// Task 3.1 – Constructor Functions

function User(name, age) {
  this.name = name;
  this.age = age;
}

User.prototype.introduce = function () {
  console.log("Name:", this.name, "| Age:", this.age);
};

const user1 = new User("Ahsan", 22);
const user2 = new User("Mohsin", 25);

console.log(user1.name);
console.log(user2.name); 

user1.introduce(); 
user2.introduce(); 

console.log(user1.introduce === user2.introduce);


//Task 3.2 – ES6 Classes (Comparison)

class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age
  }
  introduce() {
    console.log("name", this.name, "| age:", this.age);
  }
}
const student1 = new Student("Ahsan", 20);
const student2 = new Student("Mohsin", 22);
student1.introduce();
student2.introduce();


// Task 3.3 – Inheritance & Method Overriding (Hard)

class Person {
  constructor(name) {
    this.name = name}
introduce() {
    console.log("Hi, I am", this.name);
  }
}
class studentName extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }
introduce() {
    super.introduce();
    console.log("my grade is", this.grade);
  }
}

const person1 = new Person("Ahsan");
const studentName1 = new Student("Mohsin", "A")
person1.introduce();
studentName1.introduce();

// Section 4: Asynchronous JavaScript
// Task 4.1 – Sync vs Async Execution Order

console.log("start");
function normalFunction() {
  console.log("inside normal function");
}
normalFunction()
setTimeout(function () {
  console.log("inside setTimeout")
}, 0);

console.log("end");

// Task 4.2 – Callback Hell Simulation

function stepOne(callback) {
  setTimeout(function () {
    console.log("step 1 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
function stepTwo(callback) {
  setTimeout(function () {
    console.log("step 2 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
function stepThree(callback) {
  setTimeout(function () {
    console.log("step 3 completed at", new Date().toLocaleTimeString());
    callback();
  }, 1000);
}
// callback hell start
stepOne(function () {
  stepTwo(function () {
    stepThree(function () {
      console.log("sll steps complete")
    });
  });
})

// Task 4.3 – Promises vs Callbacks (Hard)

function stepOne() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("step 1 completed at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  });
}

function stepTwo() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("step 2 completed at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  });
}

function stepThree() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      console.log("step 3 completed at", new Date().toLocaleTimeString());
      resolve();
    }, 1000);
  });
}

console.log("Start at", new Date().toLocaleTimeString());

stepOne()
  .then(function () {
    return stepTwo();
  })
  .then(function () {
    return stepThree();
  })
  .then(function () {
    console.log("all steps complete at", new Date().toLocaleTimeString());
  });


// Final Project (Medium → Hard)
function TaskManager() {
  let tasks = []; 
function addTask(name, delay) {
    tasks.push({ name, delay });
    console.log("Task added:", name);
  }function runTasks() {
    tasks.forEach(function (task) {
      setTimeout(
        function () {
          console.log("task execute", task.name);
        }.bind(this),
        task.delay
      )
    });
  }


  return {
    addTask,
    runTasks
  };
}
const manager = TaskManager();
manager.addTask("download dile", 1000);
manager.addTask("process data", 2000);
manager.addTask("upload result", 3000);

manager.runTasks();
