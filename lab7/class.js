//create a person class with same details as:name,address,phone,fullinfo()
//also provide constructor to initialize default value while creating object
//also use different access modifiers
class Person {
    // Private fields
    #address;
    #phone;

    // Constructor with default values
    constructor(
        name = "Henry",
        address = "Germany",
        phone = "0007650000"
    ) {
        this.name = name;      // Public property
        this.#address = address;
        this.#phone = phone;
    }

    // Public method
    fullInfo() {
        return `Name: ${this.name}
Address: ${this.#address}
Phone: ${this.#phone}`;
    }

    // Getter methods
    getAddress() {
        return this.#address;
    }

    getPhone() {
        return this.#phone;
    }

    // Setter methods
    setAddress(address) {
        this.#address = address;
    }

    setPhone(phone) {
        this.#phone = phone;
    }
}

// Creating object with default values
const p1 = new Person();
console.log(p1.fullInfo());

// Creating object with custom values
const p2 = new Person(
    "John Doe",
    "New York",
    "9876543210"
);
console.log(p2.fullInfo());