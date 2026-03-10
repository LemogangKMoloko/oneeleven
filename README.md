

## abaout the project

This app provides a simple word-sorting demo. You enter a word, click Sort, and the UI sends the value to a POST API endpoint at `/api/sorting`. The server converts the string into an array of characters, sorts them alphabetically, and returns a JSON response like:

```json
{ "word": ["a", "e", "e", "l", "m", "p", "x"] }
```

The sorted array is displayed on the page under a "Sorted" heading.
 
 //this application is deployed on netlify for one eleven