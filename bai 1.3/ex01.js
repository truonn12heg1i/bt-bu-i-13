const person = {
    name: "Minh",

    greet: function () {
        console.log("Xin chào, mình là " + this.name);
    },

    greetLater: function () {
        setTimeout(() => {
            console.log("Xin chào, mình là " + this.name);
        }, 1000);
    }
};

person.greet();
person.greetLater();

const makeCounter = () => {
    let count = 0;

    return {
        increase: () => count++,
        decrease: () => count--,
        getValue: () => count
    };
};

const counter = makeCounter();

counter.increase();
counter.increase();

counter.decrease();