class Bank{
    balance = 10000;

    deposit(amount){
        this.balance += amount;
        console.log(`Your ${amount} deposited successfully.`);
        console.log('-------------------');
        console.log('New balance is : ' + this.balance);
        console.log('-------------------');
    }

    withdraw(amount){
        this.balance -= amount;
        console.log(`Your ${amount} deducted successfully.`);
        console.log('-------------------');
        console.log('New balance is : ' + this.balance);
        console.log('-------------------');
    }

    checkbalance(){
        console.log('Current balance is : ' + this.balance);
    }
}

const user1 = new Bank();
user1.withdraw(5000);
user1.checkbalance();