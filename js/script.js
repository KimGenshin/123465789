$(document).ready(function(){

    $(".menu").click(function(){
        var target = $(this).data("target");
        $(".section").removeClass("active");
        $("#" + target).addClass("active");
    });

    loadAttendance();

    $("#loginBtn").click(function(){

        var fname = $("#fname").val();
        var mname = $("#mname").val();
        var lname = $("#lname").val();
        var age = $("#age").val();
        var email = $("#email").val();

        if(fname=="" || mname=="" || lname=="" || age=="" || email==""){
            alert("Complete all fields!");
            return;
        }

        var fullName = fname + " " + mname + " " + lname;
        var dateTime = new Date().toLocaleString();

        var attendance = JSON.parse(localStorage.getItem("attendance")) || [];

        attendance.push({
            name: fullName,
            age: age,
            email: email,
            time: dateTime
        });

        localStorage.setItem("attendance", JSON.stringify(attendance));

        loadAttendance();
        $("input").val("");
    });

    $("#deleteLast").click(function(){
        var attendance = JSON.parse(localStorage.getItem("attendance")) || [];
        attendance.pop();
        localStorage.setItem("attendance", JSON.stringify(attendance));
        loadAttendance();
    });

    $("#clearAll").click(function(){
        localStorage.removeItem("attendance");
        loadAttendance();
    });

});

function loadAttendance(){
    var attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    $("#attendanceBody").empty();

    attendance.forEach(function(item, index){
        $("#attendanceBody").append(
            "<tr>" +
            "<td>"+item.name+"</td>" +
            "<td>"+item.age+"</td>" +
            "<td>"+item.email+"</td>" +
            "<td>"+item.time+"</td>" +
            "<td><button class='deleteBtn' onclick='deleteRow("+index+")'>Delete</button></td>" +
            "</tr>"
        );
    });
}

function deleteRow(index){
    var attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    attendance.splice(index,1);
    localStorage.setItem("attendance", JSON.stringify(attendance));
    loadAttendance();
}