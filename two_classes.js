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
        return this.balance;
    }

    historyCheck(){

        this.historyCheck = [];
    }
}

class User{

    bank = new Bank();
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    getDetails(){
        console.log(`User Name: ${this.name}, Age: ${this.age}`);
    }

    checkBalance(){
        const currentBalance = this.bank.checkbalance();
        console.log('Current balance: ' + currentBalance);
    }

}
const user1 = new User('Ram', 25);
user1.bank.deposit(5000);
user1.checkBalance();


// const bank1 = user1.bank;
// bank1.deposit(5000);
// bank1.checkbalance();