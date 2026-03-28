(() => {
  class Main {
    constructor() {
      this.employees - [];

      //hardcode employees
      this.seedData();
 
      //start program
      this.start();
    }
    //base class
    static Employee = class {
      constructor(name, age, payRate) {
        this.name = name;
        this.age = age;
        this.payRate = payRate;
        this.annualSalary = 0;
      }
    };
    //part time class
    static PartTime = class extends Main.Employee {
      constructor(name, age, payRate, hours) {
        super(name, age, payRate);
        this.hours = hours;
        this.type = "PT";
        this.calculatePay();
      }
      calculatePay() {
        this.annualSalary = this.payRate * this.hours * 52;
      }
    };

    //manager class
    static Manager = class extends Main.Employee {
      constructor(name, age, payRate, hours) {
        super(name, age, payRate);
        this.hours = hours;
        this.type = "FT";
        this.calculatePay();
      }
    };
    //starting data
    seedData() {
      this.employees.push(new Main.Manager("Latrice", 40, 20, 40));
      this.employees.push(new Main.PartTime("Caprice", 22, 10, 20));
      this.employees.push(new Main.PartTime("Maurice", 28, 12, 25));
    }

    //menu
    menu() {
      let choice;

      do {
        this.display();

        choice = prompt(
          "1. Add Employee\n" +
            "2. Remove Employee\n" +
            "3. Edit Employee\n" +
            "4. Display Employee\n" +
            "5. Exit",
        );

        if (choice === "1") this.addEmployee();
        else if (choice === "2") this.removeEmployee();
        else if (choice === "3") this.editEmployee();
        else if (choice === "4") this.display();
      } while (choice !== "5");
    }
    //add
    addEmployee() {
      let input = prompt("Enter name, age, payRate, hours:");

      let parts = input.split(",");
      let name = parts[0];
      let age = Number(parts[1]);
      let payRate = Number(parts[2]);
      let hours = Number(parts[3]);

      let emp;

      if (hours >= 40) {
        emp = new Main.Manager(name, age, payRate, hours);
      } else {
        emp = new Main.PartTime(name, age, payRate, hours);
      }
      this.employee.push(emp);
    }

    //remove
    removeEmployee() {
      let input = prompt("Enter ID or Name:");

      if (!isNaN(input)) {
        let index = Number(input) - 1;
        this.employees.splice(index, 1);
      } else {
        this.employees = this.employees.filter((e) => e.name !== input);
      }
    }

    //edit payrate
    editEmployee() {
      let id = Number(prompt("Enter employee ID:")) - 1;

      if (!this.employees[id]) return;

      let newPay = Number(prompt("Enter new pay rate:"));

      this.employees[id].payRate = newPay;
      this.employees[id].calculatePay();
    }

    //display
    display() {
      console.clear();

      console.log("Employee Tracker\n");
      console.log("ID\tName\tAge\tSalary\tHours\tPay\tType");

      this.employees.array.forEach((e, i) => {
        console.log(
          `${i + 1}\t${e.name}\t${e.age}\t$${e.annualSalary}\t${e.hours}\t$${e.payRate}\t${e.type}`,
        );
      });
    }
  }
  new Main();
})();
