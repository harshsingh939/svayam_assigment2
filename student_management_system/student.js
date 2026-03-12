class StudentManager {

    constructor() {
        this.students = JSON.parse(localStorage.getItem("students")) || [];
         this.editIndex = -1;
        this.display_student();
    }

    add_student(name, rollno,course,marks) {

        if (name.trim() === "") {
            alert("Name cannot be empty");
            return;
        }

        if ( marks < 0 || marks > 100 ) {
            alert("Marks must be between 0 and 100");
            return;
        }

        if (this.editIndex === -1) {

            let exist = this.students.some(s => s.rollno == rollno);

            if (exist) {
                alert("Student already exists!");
                return;
            }

            let student = {
                name: name,
                rollno: rollno,
                course: course,
                marks: marks
            };

            this.students.push(student);

        } else {

            this.students[this.editIndex] = {
                name,
                rollno,
                course,
                marks
            };

            this.editIndex = -1;
        }

        this.saveData();
        this.display_student();
    }

    display_student(list = this.students) {

        let table = document.getElementById("studentTable");
        table.innerHTML = "";

        list.forEach((s, index) => {

            let status = s.marks >= 40 ? "Pass" : "Fail";

            let row = `
            <tr>
                <td>${s.name}</td>
                <td>${s.rollno}</td>
                <td>${s.course}</td>
                <td>${s.marks}</td>
                <td>${status}</td>
                <td>
                    <button onclick="editstudent(${index})">Edit</button>
                    <button onclick="deletestudent(${index})">Delete</button>
                </td>
            </tr>
            `;

            table.innerHTML += row;
        });

        document.getElementById("totalStudents").innerText = this.students.length;
    }

    deletestudent(index) {
        this.students.splice(index, 1);
        this.saveData();
        this.display_student();
    }

    editstudent(index) {

        let s = this.students[index];

        document.getElementById("name").value = s.name;
        document.getElementById("rollno").value = s.rollno;
        document.getElementById("course").value = s.course;
        document.getElementById("marks").value = s.marks;   

        this.editIndex = index;
    }

    searchstudent(keyword) {

        let result = this.students.filter(s =>
            s.name.toLowerCase().includes(keyword.toLowerCase())
        );

        this.display_student(result);
    }

    saveData() {
        localStorage.setItem("students", JSON.stringify(this.students));
    }
}


const manager = new StudentManager();



function handleform(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let rollno = document.getElementById("rollno").value;
    let course = document.getElementById("course").value;
    let marks = Number(document.getElementById("marks").value);
    console.log(name, rollno, course, marks);   

    manager.add_student(name, rollno, course, marks);

    document.getElementById("studentform").reset();
}


function deletestudent(index) {
    manager.deletestudent(index);
}


function editstudent(index) {
    manager.editstudent(index);
}


function searchstudent() {

    let keyword = document.getElementById("search").value;

    manager.searchstudent(keyword);
}