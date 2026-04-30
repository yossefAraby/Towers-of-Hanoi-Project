// IDSS Project

function hanoiRecursive(n, start, end, helper) {
    if (n === 0) return;
    hanoiRecursive(n - 1, start, helper, end);
    console.log("Move disk " + n + " from " + start + " to " + end);
    hanoiRecursive(n - 1, helper, end, start);
}

function hanoiIterative(n, start, end) {
    var helper = 6 - start - end;
    var total = Math.pow(2, n) - 1;
    var stacks = {};
    stacks[start] = [];
    stacks[helper] = [];
    stacks[end] = [];
    for (var i = n; i >= 1; i--) stacks[start].push(i);
    var rotation = n % 2 === 0
        ? [[start, helper], [start, end], [helper, end]]
        : [[start, end], [start, helper], [helper, end]];
    for (var move = 1; move <= total; move++) {
        var pair = rotation[(move - 1) % 3];
        var a = pair[0], b = pair[1];
        var topA = stacks[a].length ? stacks[a][stacks[a].length - 1] : 9999;
        var topB = stacks[b].length ? stacks[b][stacks[b].length - 1] : 9999;
        if (topA < topB) {
            var disk = stacks[a].pop();
            stacks[b].push(disk);
            console.log("Move disk " + disk + " from " + a + " to " + b);
        } else {
            var disk = stacks[b].pop();
            stacks[a].push(disk);
            console.log("Move disk " + disk + " from " + b + " to " + a);
        }
    }
}

var n = parseInt(process.argv[2], 10);
var method = process.argv[3];

if (!n || !method) {
    console.log("Usage: node Hanoi_ConsoleCode.js <disks> recursive|iterative");
    console.log("Example: node Hanoi_ConsoleCode.js 3 recursive");
    process.exit(0);
}

if (method !== "recursive" && method !== "iterative") {
    console.log("Unknown method. Use: recursive or iterative");
    process.exit(0);
}

console.log("=== Towers of Hanoi ===");
console.log("Disks: " + n + ", Method: " + method);
if (method === "iterative") hanoiIterative(n, 1, 3);
else hanoiRecursive(n, 1, 3, 2);
console.log("Total moves: " + (Math.pow(2, n) - 1));


// How to run?
// via browser: Hanoi_ConsoleCode(BrowserRuntime).html — open in browser → F12 → Console → use functions directly → hanoiRecursive(n, start, end, helper) or hanoiIterative(n, start, end)
// via terminal: node <Hanoi_ConsoleCode.js_file_path> <disks> <recursive or iterative>