var dataModule = (function () {

    var lineReturn = "|";

    var shuffleArray = function (array) {
        var newArray = [];
        while (array.length > 0) {
            var randomIndex = Math.floor(Math.random() * array.length)
            newArray.push(array[randomIndex]);
            //array.splice(randomIndex, 1);
            array = array.filter(item => item !== array[randomIndex]);
        }

        return newArray;
    };

    String.prototype.capitalize = function () {
        return this.charAt(0).toUpperCase() + this.slice(1)
    }

    var capitalizeRamdom = function (arrayOfStrings) {
        return arrayOfStrings.map(currentWord => {
            var x = Math.floor(4 * Math.random());

            // 25% chance to capitalize the word
            x === 3 ? currentWord.capitalize() : currentWord;
        })
    }

    var addRandomPunctuation = function (arrayOfStrings) {
        var items = [lineReturn, ",", ".", "!", "?", "", "", "", "", ""]; // 50% chance to add punctuation, 50% chance to add nothing

        return arrayOfStrings.map(currentWord => {
            var randomPunctuation = items[Math.floor(Math.random() * items.length)];
            return currentWord + randomPunctuation;
        })
    }

    var appData = {
        indicators: {
            testStarted: false,
            testEnded: false,
            totalTestTime: 0,
            timeLeft: 0,
        },
        results: {
            wpm: 0,
            wpmChange: 0,
            cpm: 0,
            cpmChange: 0,
            accuracy: 0,
            accuracyChange: 0,
            numOfCorrectWords: 0,
            numOfCorrectCharacters: 0,
            numOfTestCharacters: 0,
        },
        words: {
            currentWord: {},
            currentWordIndex: 0,
            testWords: [],
        }
    };

    var word = function (index) { };

    return {
        setTestTime: function (x) { //sets the total test time to x

        },
        initializeTimeLeft: function () { //sets the time left to the total test time
        },
        startTest: function () { //sets the testStarted indicator to true

        },
        endTest: function () { //sets the testEnded indicator to true

        },
        getTimeLeft: function () { //returns the time left
        },
        reduceTime: function () { //reduces the time left by 1 second

        },
        timeLeftIsZero: function () { //returns true if the time left is 0, false otherwise
        },
        testStarted: function () { //returns the value of the testStarted indicator
        },
        testEnded: function () { //returns the value of the testEnded indicator
        },


        calculateWPM: function () { //calculates the words per minute and updates the wpm and wpmChange properties in the results object

        },
        calculateCPM: function () { //calculates the characters per minute and updates the cpm and cpmChange properties in the results object

        },
        calculateAccuracy: function () { //calculates the accuracy and updates the accuracy and accuracyChange properties in the results object             
        },


        fillListOfTestWords: function (textNumber, words) { //fills the testWords array with x random words from the wordList array
            var result = words.split(" ");
            if (textNumber == 0) {
                result = shuffleArray(result);
                result = capitalizeRamdom(result);
                result = addRandomPunctuation(result);
            }
            appData.words.testWords = result;
        },
        getListOfTestWords: function () { //returns the testWords array
            return appData.words.testWords;
        },
        moveToNextWord: function () { //moves the currentWordIndex to the next index and updates the currentWord property to the next word in the testWords array

        },
        updateCurrentWord: function (x) { //updates the currentWord property to the word object with the value of x in the testWords array

        }
    }
})();
