
const correctPIN = "1234"; // correct PIN
let attempts = 0; 
let balance = "5000";         // track wrong attempts



document.getElementById("startBtn").addEventListener ("click",function (){
 let cardNumber = document.getElementById("card").value.trim();
if(cardNumber===""){
    alert("⚠️ Please enter your card number!");

}else if(cardNumber.length !==8){
     alert("❌ Invalid card number. Must be 8 digits!");
}else { alert("✅ Card Accepted! Please enter your PIN.");
    // hide cardsection
     document.getElementById("cardSection").style.display = "none"; 
    //  show pin section
        document.getElementById("pinSection").style.display = "block";
        document.getElementById("heading").innerText = "Enter Your PIN";
}
});

document.getElementById("pinBtn").addEventListener("click",function(){

let pin = document.getElementById("pin").value.trim();
if(pin===correctPIN){
    alert("🎉 PIN Correct! Welcome to your account.")
}else{
    attempt++;
    if(attempts>=3){
        alert("❌ Wrong PIN entered 3 times. Card Blocked!");
     document.getElementById("pinBtn").disabled = true;
    
    }else {
        alert(`❌ Wrong PIN! Attempts left: ${3 - attempts}`);
    }
}
});
// menu section
function checkBalance() {
  alert(`💰 Your current balance is: $${balance}`);

function withDraw(){
    let amount = +prompt("Enter amount to withdraw");
    amount=parseInt(amount);
}
}
 if (isNaN(amount) || amount <= 0) {
    alert("⚠️ Invalid amount!");
  } else if (amount > balance) {
    alert("❌ Insufficient balance!");
  } else {
    balance -= amount;
    alert(`✅ Withdrawal successful! Remaining balance: $${balance}`);
  }


function deposit() {
  let amount = prompt("Enter amount to deposit:");
  amount = parseInt(amount);

  if (isNaN(amount) || amount <= 0) {
    alert("⚠️ Invalid amount!");
  } else {
    balance += amount;
    alert(`✅ Deposit successful! New balance: $${balance}`);
  }
}

function exitATM() {
  alert("👋 Thank you for using our ATM!");
  location.reload(); // Restart ATM
}
















