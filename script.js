var name = prompt("Enter your name");
var age = prompt("Enter your age");
var weight = prompt("Enter your weight (kg)");


if (weight === "" || isNaN(weight)) {
    console.log("apna weight likho");
} else {

    var w = Number(weight); 

    var msg = "";

    if (w < 40) {
        msg = "Weight kam hai khana double kro";
    }
    else if (w <= 70) {
        msg = "Weight theek hai";
    }
    else {
        msg = "Weight zyada hai diet kro";
    }

    
    console.log("Name: " + name);
    console.log("Age: " + age);
    console.log("Weight: " + weight); 
    console.log("Advice: " + msg);
}