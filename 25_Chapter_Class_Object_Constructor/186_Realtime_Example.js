class Student {
    static collegeName = "PW 4X Batch";
    static mentorName = "prrammoddutta";


    constructor(name,score) {
        this.name = name;
        this.score = score;
    }
    static display() {
        console.log(this.name + " are part of the ", Student.collegeName + " " + this.score);
    }
    nsf(){
        console.log(this.name);
    }
}
let amit = new Student("Amit",80);
let miti_jha = new Student("Miti Jha",91);
let karthik = new Student("Karthik",87);
let padmini = new Student("Padmini",99);
console.log(Student.collegeName);
console.log(amit.name);
console.log(miti_jha.name);
console.log(karthik.name);
console.log(padmini.name);
console.log(Student.mentorName);
Student.display();