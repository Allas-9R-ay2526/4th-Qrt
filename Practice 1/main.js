// USING innerHTML
function checkAge() {
   let age = document.getElementById("age").value;

   if (Number(age) >= 18){
       document.getElementById("sagot").innerHTML="Status: You're eligible to vote";
   }

   else {
        document.getElementById("sagot").innerHTML="Status: You're still a minor"
   }

}