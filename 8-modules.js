// comonJS every file is a module(by default)
// Modules: encapsulated code (only share minimum)
const name = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./6-lternative-flavor')
require('./7-mine-grenade')
// For every time you create your own module you'll have to start with dot. and then forward slash

sayHi("Collins")
sayHi(name.john)
sayHi(name.babe)

const os = require('os');
// Info about current user
const user =  os.userInfo()
console.log(user);

// Method returns the system uptime in seconds


console.log(`The system up time is ${os.uptime()} seconds`);

const current = {
  name:os.type(),
  release:os.release(),
  freeMem:os.freemem(),
};
console.log(current);



