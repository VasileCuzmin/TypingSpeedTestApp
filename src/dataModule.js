var dataModule = (function () {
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


        fillListOfTestWords: function (x) { //fills the testWords array with x random words from the wordList array

        },
        getListOfTestWords: function () { //returns the testWords array
        },
        moveToNextWord: function () { //moves the currentWordIndex to the next index and updates the currentWord property to the next word in the testWords array

        },
        updateCurrentWord: function (x) { //updates the currentWord property to the word object with the value of x in the testWords array

        }
    }
})();
