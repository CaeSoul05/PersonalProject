# Caelan's Favorite Games

A project for my web development class that has descriptions and app icons for my current favorite video games that includes a quiz.

## Project files

- `index.html` - The homepage that has the descriptions of the games as well as their app icons. It holds a link to the quiz page.
- `GameQuiz.html` - The quiz page that uses javascript to change with user input.
- `GameStyle.css` - The stylesheet that is used across the project.
- `GameJavaScript.js` - The javascript file that handles the scoring, answer feedback, and the submit/reset behavior.

- Image files - All the .jpgs are used in the homepage for the app icons

## How to run

Make sure all the files are in the same folder. (Has now been moved to a github repository with a live website. You can alternatively use this link: https://caesoul05.github.io/PersonalProject/ ) Then, open `GameIndex.html` in a web browser. The "Take the quiz!" button will redirect to the quiz. 

## Using it on a phone

The pages are responsive, and fit into a phone's screen.


## JavaScript logic

Each question stores its correct answer in the `data-answer` attribute. When the "submit" button is clicked, JavaScript checks these values against the selected answer. It will then calculate the total correct answers and display that number, as well as change the color of the text for correct/incorrect options. After the scoring is complete, the submit and answer buttons are disabled until the "reset" button is pressed. The reset button will clear all answer feedback and enable interaction again.
