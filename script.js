const outputBox = document.getElementById('outputBox');

        // Helper function to print output
        function printOutput(message) {
            outputBox.innerHTML = message;
        }

        // Clear output box
        function clearOutput() {
            outputBox.innerHTML = "";
        }

        // 1. If-Else logic
        function runIfElse() {
            let userAge = prompt("Please enter your age:");
            
            // Handle cancel button or empty input
            if (userAge === null || userAge.trim() === "") {
                printOutput("<span class='text-danger'>Input canceled or left empty.</span>");
                return;
            }

            userAge = Number(userAge);

            if (isNaN(userAge)) {
                printOutput("<span class='text-danger'>Error: Please enter a valid number.</span>");
            } else if (userAge >= 18) {
                printOutput(`Age entered: ${userAge}. <br><strong>Result: You are eligible to vote. (Adult)</strong>`);
            } else if (userAge > 0 && userAge < 18) {
                printOutput(`Age entered: ${userAge}. <br><strong>Result: You are not eligible to vote yet. (Minor)</strong>`);
            } else {
                printOutput("<span class='text-danger'>Error: Age cannot be negative.</span>");
            }
        }

        // 2. Switch statement logic
        function runSwitch() {
            let day = prompt("Enter a number (1-7) to get the day of the week:");
            
            if (day === null) {
                printOutput("<span class='text-danger'>Input canceled.</span>");
                return;
            }

            let dayName;
            
            switch (day.trim()) {
                case "1": dayName = "Monday"; break;
                case "2": dayName = "Tuesday"; break;
                case "3": dayName = "Wednesday"; break;
                case "4": dayName = "Thursday"; break;
                case "5": dayName = "Friday"; break;
                case "6": dayName = "Saturday"; break;
                case "7": dayName = "Sunday"; break;
                default:
                    dayName = "Invalid Input";
            }

            if (dayName === "Invalid Input") {
                printOutput("<span class='text-danger'>Please enter a valid number between 1 and 7.</span>");
            } else {
                printOutput(`You entered ${day}. <br><strong>The day is: ${dayName}</strong>`);
            }
        }

        // 3. Do-While loop logic
        function keepAskingName() {
            let userName;
            
            // The loop will keep executing until the user types something
            do {
                userName = prompt("Please enter your name (Cannot be left blank):");
            } while (userName === null || userName.trim() === "");

            printOutput(`Loop finished! <br><strong>Welcome, ${userName}!</strong>`);
        }