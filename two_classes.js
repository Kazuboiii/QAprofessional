class Bank{
    balance = 10000;
     historyCheck = [];

    deposit(amount){
        if(amount > 0){
            this.balance += amount;
            this.historyCheck.push(amount)
        }
        console.log(`Your ${amount} deposited successfully.`);
        console.log('-------------------');
        console.log('New balance is : ' + this.balance);
        console.log('-------------------');
    }

    withdraw(amount){
        if (amount>0 && amount <= this.balance){
        this.balance -= amount;
        this.historyCheck.push(-amount);
        }
        console.log(`Your ${amount} deducted successfully.`);
        console.log('-------------------');
        console.log('New balance is : ' + this.balance);
        console.log('-------------------');
    }

    checkbalance(){
        return this.balance;
    }

    showhistory(){
        console.log(this.historyCheck);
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
// const user1 = new User('Ram', 25);
// user1.bank.deposit(5000);
// user1.checkBalance();
const bank1 = new Bank();
bank1.deposit(5000);
bank1.withdraw(2000);
bank1.showhistory();
bank1.checkbalance();



// const bank1 = user1.bank;
// bank1.deposit(5000);
// bank1.checkbalance();