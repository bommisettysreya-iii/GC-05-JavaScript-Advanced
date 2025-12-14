function convert() {

    const code = document.getElementById("code").value.trim().toLowerCase();
    const value = parseFloat(document.getElementById("value").value);
    let result = "";

    if (isNaN(value)) {
        alert("Please enter a valid number!");
        return;
    }

    switch (code) {

        // Length
        case "1a": // meter to foot
            result = value + " meter = " + (value * 3.281).toFixed(3) + " foot";
            break;

        case "1b": // foot to meter
            result = value + " foot = " + (value / 3.281).toFixed(3) + " meter";
            break;

        case "1c": // centimeter to inch
            result = value + " cm = " + (value / 2.54).toFixed(3) + " inch";
            break;

        case "1d": // inch to centimeter
            result = value + " inch = " + (value * 2.54).toFixed(3) + " cm";
            break;

        // Volume
        case "2a": // cubic meter to litre
            result = value + " cubic meter = " + (value * 1000).toFixed(3) + " litre";
            break;

        case "2b": // litre to cubic meter
            result = value + " litre = " + (value / 1000).toFixed(3) + " cubic meter";
            break;

        // Area
        case "3a": // square foot to acre
            result = value + " sq foot = " + (value / 1076.391).toFixed(6) + " acre";
            break;

        case "3b": // acre to square foot
            result = value + " acre = " + (value * 1076.391).toFixed(3) + " sq foot";
            break;

        default:
            alert("Invalid conversion code!");
            return;
    }

    document.getElementById("result").innerText = result;
}
