class UniversityEmployee {
    constructor(name, address, salary) {
        this.name = name;
        this.address = address;
        this.salary = salary;
    }
    
    salaryModify(addition) {
        this.salary += addition;
    }
}

class Teacher extends UniversityEmployee {
    constructor(name, address, salary, department) {
        super(name, address, salary);
        this.department = department;
        this.courses = [];
    }
    
    course(course) {
        this.courses.push(course);
    }
    numberCourses() {
        return this.courses.length;
    }
}