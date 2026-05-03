// Get today's day number (0 = Sunday, 1 = Monday, ... 6 = Saturday)
let today = new Date().getDay();
let dayName = "";

switch (today) {
    case 0:
        dayName = "Sunday";
        break;
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    default:
        dayName = "Unknown Day";
}

// Display the day in an alert box
alert("Today is: " + dayName);