function greet(name) {
    const message = "Hello, " + name + "!";
    document.getElementById("output").innerHTML += message + "<br>";
}
function scopeDemo() {
    if (true) {
        var x = "I am var (function-scoped)";
        let y = "I am let (block-scoped)";
        const z = "I am const (block-scoped, cannot change)";

        document.getElementById("output").innerHTML += x + "<br>";
        document.getElementById("output").innerHTML += y + "<br>";
        document.getElementById("output").innerHTML += z + "<br>";
    }
    document.getElementById("output").innerHTML += x + " — still accessible<br>";
}
greet("Alex");
scopeDemo();


