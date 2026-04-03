7. Type of Triangle
let a = 5, b = 5, c = 5;

if (a == b && b == c) {
    console.log("Equilateral");
} else if (a == b || b == c || a == c) {
    console.log("Isosceles");
} else {
    console.log("Scalene");
}