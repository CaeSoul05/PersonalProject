# Caelan's Favorite Games

A project for my web development class that has descriptions and app icons for my current favorite video games that includes a quiz.

## Project files

- `GameIndex.html` - The homepage that has the descriptions of the games as well as their app icons. It holds a link to the quiz page.
- `GameQuiz.html` - The quiz page that uses javascript to change with user input.
- `GameStyle.css` - The stylesheet that is sued across the project.
- `GameJavaScript.js` - The javascript file that handles the scoring, answer feedback, and the submit/reset behavior.

- Image files - All the .jpgs are used in the homepage for the app icons

## How to run

Make sure all the files are in the same folder. Then, open `GameIndex.html` in a web browser. The "Take the quiz!" button will redirect to the quiz.

## Using it on a phone

The pages are responsive, but a phone cannot access files stored on your computer just by opening the computer's `GameIndex.html`. Publish the project or serve it from your computer:

- **Publish it:** Put the project files (including the `.jpg` images) in a GitHub repository, then enable GitHub Pages in the repository's **Settings → Pages**. Open the Pages URL on your phone.
- **Test it on your Wi-Fi:** In the project folder on your computer, run `python -m http.server 8000`. Find your computer's local IP address, then open `http://<computer-ip>:8000/GameIndex.html` on your phone while both devices are on the same Wi-Fi. Allow Python through Windows Firewall on a private network if prompted. Stop the server with Ctrl+C when finished.

Keep `GameIndex.html`, `GameQuiz.html`, `GameStyle.css`, `GameJavaScript.js`, and all game image files together in the published/served folder so their relative links work.

## JavaScript logic

Each question stores its correct answer in the `data-answer` attribute. When the "submit" button is clicked, JavaScript checks these values against the selected answer. It will then calculate the total correct answers and display that number, as well as change the color of the text for correct/incorrect options. After the scoring is complete, the submit and answer buttons are disabled until the "reset" button is pressed. The reset button will clear all answer feedback and enable interaction again.