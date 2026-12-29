const events = require("events");

class MyClass extends events {
  startTicks() {
    setInterval(() => {
      this.emit("tick");
    }, 1000);

    setInterval(() => {
      this.emit("tick10");
    }, 10000);
  }
}

const obj = new MyClass();

obj.on("tick", () => {
  console.log("Second thai tevu kidhu");
});

obj.on("tick10", () => {
  console.log("10 Second thai tevu kidhu");
});

obj.startTicks();
