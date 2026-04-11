var wordsModule = (function () {
    var words = [
        "The quick brown fox jumps over the lazy dog",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        "Typing tests are a great way to improve your typing speed and accuracy",
        "Practice makes perfect, so keep on typing",
    ];

    return {
        getWords: function (textNumber) { //returns the test words based on the given text number
            return words[textNumber];
        }
    };
})();