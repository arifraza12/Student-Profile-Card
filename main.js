function changeProfile(){

    let studentName = prompt("Enter Student Name:");
    let rollNo = prompt("Enter Roll Number:");
    let course = prompt("Enter Course Name:");

    if(studentName){
        document.getElementById("name").innerHTML = studentName;
    }

    if(rollNo){
        document.getElementById("roll").innerHTML = "Roll No: " + rollNo;
    }

    if(course){
        document.getElementById("course").innerHTML = "Course: " + course;
    }

    alert("Profile Updated Successfully!");
}