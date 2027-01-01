var rotateLeft = "\u2939"
var rotateRight = "\u2935"
var leftArrow = "\u2190"
var division = "\u00f7"
var multiplication = "\u00d7"
var squareRoot = "\u221a"
var plusminus = "\u00b1"

var currentText = "0"
// Shown instead of "inf" for 1 ÷ 0 and other results that are no number
var errorText = qsTr("Error")
var lastText = ""
var floatPrecision = 13
// currentOperation

var memory = 0
var lastOp = ""
var timer = 0
var currentOperation = ""
// True when the last digit was refused: the number has the most characters it can take
var inputFull = false

function disabled(op) {
    // After "=" the decimal point starts a new number, so the point of the result does not count
    if (op == "." && lastOp != "=" && currentText.toString().indexOf(".") != -1) {
        return true
    } else if (op == squareRoot &&  currentText.toString().search(/-/) != -1) {
        return true
    } else {
        return false
    }
}

function checkResult() {
    if (currentText !== "" && currentText !== "-" && !isFinite(currentText)) {
        currentText = errorText
    }
}

 function doOperation(op) {
     inputFull = false
     if (disabled(op)) {
         return
     }

    if (op.toString().length==1 && ((op >= "0" && op <= "9") || op==".") ) {
        if (currentText.toString().length >= 14 && lastOp != '=') {
            inputFull = true
            return; // No arbitrary length numbers
        }
        if (currentText == "0" || currentText == errorText || lastOp == '=')
            currentText = op.toString()
        else
            currentText = currentText + op.toString()
        // A decimal point without a digit before it gets a leading zero
        if (currentText == "." || currentText == "-.")
            currentText = currentText.replace(".", "0.")
        lastOp = op
        calcwindow.displayOperation = ""
        return
    }
    lastOp = op

    if (op == plusminus) {
        if (Number(currentText.valueOf()) != 0)
            currentText = (currentText.valueOf() * -1).toString()
        else if (currentText == "-")
            currentText = "0"
        else
            currentText = "-"
        return
    }

    if (currentOperation == "+") {
        currentText = Number(currentText.valueOf()) + Number(lastText.valueOf())
        currentText = parseFloat(currentText.toPrecision(floatPrecision))
    } else if (currentOperation == "-") {
        currentText = Number(lastText.valueOf()) - Number(currentText.valueOf())
        currentText = parseFloat(currentText.toPrecision(floatPrecision))
    } else if (currentOperation == multiplication) {
        currentText = Number(lastText.valueOf()) * Number(currentText.valueOf())
        currentText = parseFloat(currentText.toPrecision(floatPrecision))
    } else if (currentOperation == division) {
        currentText = Number(Number(lastText.valueOf()) /
                Number(currentText.valueOf()))
        currentText = parseFloat(currentText.toPrecision(floatPrecision))
    } else if (currentOperation == "=") {
    }
    checkResult()

    if (op == "+" || op == "-" || op == multiplication || op == division) {
        calcwindow.displayOperation = op
        currentOperation = op
        lastText = currentText
        currentText = ""
        return
    }

    currentOperation = ""
    calcwindow.displayOperation = ""

    lastText = ""

    if (op == "1/x") {
        currentText = (1 / currentText.valueOf()).toString()
    } else if (op == "x^2") {
        currentText = (currentText.valueOf() *
                currentText.valueOf()).toString()
    } else if (op == "Abs") {
        currentText = (Math.abs(currentText.valueOf())).toString()
    } else if (op == "Int") {
        currentText = (Math.floor(currentText.valueOf())).toString()
    } else if (op == squareRoot) {
        currentText = (Math.sqrt(currentText.valueOf())).toString()
    } else if (op == "mc") {
        memory = 0;
    } else if (op == "m+") {
        memory += currentText.valueOf()
    } else if (op == "mr") {
        currentText = memory.toString()
    } else if (op == "m-") {
        memory = currentText.valueOf()
    } else if (op == leftArrow) {
        currentText = currentText == errorText ? "" : currentText.toString().slice(0, -1)
        if (currentText.length == 0) {
            currentText = "0"
        }
    } else if (op == "Off") {
        Qt.quit();
    } else if (op == "C") {
        currentText = "0"
    } else if (op == "AC") {
        memory = 0
        lastOp = ""
        currentText ="0"
    }
    checkResult()
}

