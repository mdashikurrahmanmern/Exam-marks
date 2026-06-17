
let score = Number(prompt("Enter your score"));



if (score > 100 || score < 0) {
    console.log("number is invalid");
}
else if (score >= 95){
    console.log("A+")
}
else if (score >= 90){
    console.log("A")
}
else if (score >= 85){
    console.log("A-")
}
else if (score >= 80){
    console.log("B+")
}
else if (score >= 70){
    console.log("B")
}
else if (score >= 60){
    console.log("B-")
}
else if (score >=50 ){
    console.log("C+")
}
else if (score >= 40){
    console.log("C")
}
else if (score >= 33){
    console.log("C-")
}
else {
    console.log("F")
}
