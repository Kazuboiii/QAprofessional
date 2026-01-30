function deposit(amount, account){
    if( amount <= 0 ){
        console.log("Deposit unsuccessful");
        return;
    }
    else{
        amount += account.balance;
        account.balance = amount;
        console.log("Deposit successful. New balance is: " + account.balance);
    }
    
}
function withdraw(amount,account){
    if (amount > account.balance){
        console.log("Insufficient funds");
        return;
    }
    else{
        account.balance -= amount;
        console.log("Withdrawal successful. New balance is: " + account.balance);
    }
}
function bankbalance(account){
    console.log('Current balance is : ' +account.balance)
}

let account = {
    balance: 1000
}
 function banking(){
    deposit(1000, account);
    withdraw(500, account);
    bankbalance (account);
 }

 banking();
