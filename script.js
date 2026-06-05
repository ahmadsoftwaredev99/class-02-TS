"use strict";
// interface typeScript {
//   name: string;
//   email: string;
//   password: number;
// }
// class userDetails implements typeScript {
//   name: string;
//   email: string;
//   password: number;
//   constructor(a: string, b: string, c: number) {
//     this.name = a;
//     this.email = b;
//     this.password = c;
//   }
// }
// class userInfo extends userDetails {
//   phone: number;
//   address: string;
//   constructor(a: string = 'Ali', b: string = "hello@gamil.com", c: number = 3999, d: number = 3287934899, e: string = "Muslim Twon No 1") {
//     super(a,b,c);
//     this.phone = d;
//     this.address = e;
//   }
// }
Object.defineProperty(exports, "__esModule", { value: true });
// let details1 = new userInfo("Ahmad","ahmadmdev@gmail.com",123450,1244,"asdfghj");
// let details2 = new userInfo();
// // let details3 = new userInfo();
// console.log("details1", details1);
// console.log("details2", details2);
// // console.log("details2", details3);
class encapsulation {
    name;
    pass;
    adim;
    constructor(a, b, c) {
        this.name = a;
        this.pass = b;
        this.adim = c;
    }
    getPass() {
        return this.pass;
    }
    firstMethod() {
        console.log('Hello I"m Ahmad');
    }
}
let hide = new encapsulation('Ahmad', 34567, 'superAdmin');
hide.firstMethod();
console.log(hide.getPass());
// console.log(hide.firstMethod());
//# sourceMappingURL=script.js.map