
// Global scope for let and var behaves same
let a = 100;
console.log(a);
function fun(){
    console.log(a);
}
fun();
