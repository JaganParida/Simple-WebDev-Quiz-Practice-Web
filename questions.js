const questionsDatabase = [
  // ==========================================
  // EASY (34 Questions)
  // ==========================================
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language",
    ],
    correctIndex: 0,
    difficulty: "Easy",
    explanation:
      "HTML stands for Hyper Text Markup Language, the standard markup language for creating web pages.",
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["&lt;script&gt;", "&lt;css&gt;", "&lt;style&gt;", "&lt;link&gt;"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The <style> tag is used to define internal CSS styles within the <head> of an HTML document.",
  },
  {
    question:
      "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
    options: ["title", "src", "alt", "longdesc"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The 'alt' attribute provides alternative text for screen readers and acts as a fallback if the image fails to load.",
  },
  {
    question: "Choose the correct HTML element for the largest heading:",
    options: ["&lt;heading&gt;", "&lt;h6&gt;", "&lt;head&gt;", "&lt;h1&gt;"],
    correctIndex: 3,
    difficulty: "Easy",
    explanation: "<h1> defines the most important and largest heading in HTML.",
  },
  {
    question: "Which HTML element is used to insert a line break?",
    options: ["&lt;break&gt;", "&lt;lb&gt;", "&lt;br&gt;", "&lt;hr&gt;"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The <br> tag inserts a single line break without starting a new paragraph.",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Creative Style Sheets",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "CSS stands for Cascading Style Sheets, used to format the layout of web pages.",
  },
  {
    question: "Which HTML tag is used to make a text bold?",
    options: ["&lt;b&gt;", "&lt;bold&gt;", "&lt;important&gt;", "&lt;i&gt;"],
    correctIndex: 0,
    difficulty: "Easy",
    explanation:
      "The <b> tag makes text bold without adding any extra semantic importance (unlike <strong>).",
  },
  {
    question: "How do you select an element with id 'demo' in CSS?",
    options: [".demo", "#demo", "*demo", "demo"],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "The hash (#) symbol is used in CSS to select an element by its unique ID.",
  },
  {
    question: "Which CSS property is used to change the background color?",
    options: ["color", "bgcolor", "background-color", "inner-color"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The 'background-color' property sets the background color of an element.",
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-size", "text-style", "font-size"],
    correctIndex: 3,
    difficulty: "Easy",
    explanation:
      "The 'font-size' property is used to change the size of the text.",
  },
  {
    question:
      "How do you make each word in a text start with a capital letter using CSS?",
    options: [
      "text-style: capitalize",
      "text-transform: capitalize",
      "font-variant: uppercase",
      "text-transform: uppercase",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "The 'text-transform: capitalize' property converts the first letter of each word to uppercase.",
  },
  {
    question: "What is the correct CSS syntax to make all <p> elements bold?",
    options: [
      "p {font-weight: bold;}",
      "p {text-size: bold;}",
      "&lt;p style='font-size:bold'&gt;",
      "p {font-style: bold;}",
    ],
    correctIndex: 0,
    difficulty: "Easy",
    explanation:
      "The 'font-weight' property determines how thick or thin characters in text should be displayed.",
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    options: [
      "&lt;js&gt;",
      "&lt;scripting&gt;",
      "&lt;script&gt;",
      "&lt;javascript&gt;",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "JavaScript code is inserted between <script> and </script> tags in HTML.",
  },
  {
    question:
      "What is the correct syntax for referring to an external script called 'app.js'?",
    options: [
      "&lt;script href='app.js'&gt;",
      "&lt;script name='app.js'&gt;",
      "&lt;script src='app.js'&gt;",
      "&lt;link src='app.js'&gt;",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The 'src' attribute of the <script> tag is used to specify the URL of an external JavaScript file.",
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    options: [
      "msg('Hello World');",
      "alertBox('Hello World');",
      "alert('Hello World');",
      "msgBox('Hello World');",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The alert() method displays an alert box with a specified message and an OK button.",
  },
  {
    question: "How do you create a function in JavaScript?",
    options: [
      "function = myFunction()",
      "function myFunction()",
      "function:myFunction()",
      "create myFunction()",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "A JavaScript function is defined with the 'function' keyword, followed by a name, followed by parentheses ().",
  },
  {
    question: "How do you call a function named 'myFunction'?",
    options: [
      "call function myFunction()",
      "call myFunction()",
      "myFunction()",
      "execute myFunction()",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "To invoke (call) a function, you write the function's name followed by parentheses.",
  },
  {
    question: "How to write an IF statement in JavaScript?",
    options: ["if i = 5 then", "if i == 5 then", "if (i == 5)", "if i = 5"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The condition in an 'if' statement must be enclosed in parentheses.",
  },
  {
    question: "How does a WHILE loop start?",
    options: [
      "while i = 1 to 10",
      "while (i <= 10; i++)",
      "while (i <= 10)",
      "while i <= 10",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "A while loop runs as long as the specified condition inside the parentheses evaluates to true.",
  },
  {
    question: "How can you add a comment in a JavaScript?",
    options: [
      "",
      "'This is a comment",
      "//This is a comment",
      "* This is a comment *",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "Single-line comments in JavaScript start with two forward slashes (//).",
  },
  {
    question: "What is the correct way to write a JavaScript array?",
    options: [
      "var colors = 1 = ('red'), 2 = ('green')",
      "var colors = ['red', 'green', 'blue']",
      "var colors = (1:'red', 2:'green')",
      "var colors = 'red', 'green', 'blue'",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "JavaScript arrays are written with square brackets, and items are separated by commas.",
  },
  {
    question: "How do you round the number 7.25, to the nearest integer in JS?",
    options: ["rnd(7.25)", "Math.round(7.25)", "Math.rnd(7.25)", "round(7.25)"],
    correctIndex: 1,
    difficulty: "Easy",
    explanation: "Math.round() rounds a number to its nearest integer.",
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    options: ["onmouseclick", "onchange", "onclick", "onmouseover"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The 'onclick' event is triggered when the user clicks an element.",
  },
  {
    question: "How do you declare a JavaScript variable?",
    options: [
      "variable carName;",
      "var carName;",
      "v carName;",
      "declare carName;",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "You can declare a JavaScript variable using 'var', 'let', or 'const'.",
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    options: ["*", "-", "=", "x"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The equals sign (=) is the assignment operator in JavaScript.",
  },
  {
    question: "What does the <a> tag do in HTML?",
    options: [
      "Adds audio",
      "Defines a hyperlink",
      "Creates an article",
      "Aligns text",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "The <a> (anchor) tag defines a hyperlink, which is used to link from one page to another.",
  },
  {
    question:
      "Which CSS property is used to change the text color of an element?",
    options: ["fgcolor", "text-color", "color", "font-color"],
    correctIndex: 2,
    difficulty: "Easy",
    explanation: "The 'color' property in CSS specifies the color of text.",
  },
  {
    question: "Which HTML tag is used for an unordered list?",
    options: ["&lt;ol&gt;", "&lt;ul&gt;", "&lt;li&gt;", "&lt;list&gt;"],
    correctIndex: 1,
    difficulty: "Easy",
    explanation: "<ul> defines an unordered (bulleted) list.",
  },
  {
    question: "What is the correct HTML for making a checkbox?",
    options: [
      "&lt;checkbox&gt;",
      "&lt;input type='checkbox'&gt;",
      "&lt;input type='check'&gt;",
      "&lt;check&gt;",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation: "<input type='checkbox'> renders a checkbox element in forms.",
  },
  {
    question: "What does the 'typeof' operator do in JS?",
    options: [
      "Checks if a variable exists",
      "Returns the data type of its operand",
      "Creates a new type",
      "Casts a variable to a string",
    ],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "The typeof operator returns a string indicating the type of the unevaluated operand.",
  },
  {
    question: "What does CSS 'float: right' do?",
    options: [
      "Pushes the element to the top",
      "Hides the element",
      "Positions the element to the right of its container",
      "Makes the element transparent",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation:
      "The float property places an element on the left or right side of its container, allowing text and inline elements to wrap around it.",
  },
  {
    question: "Which method removes the last element from an array in JS?",
    options: ["shift()", "pop()", "push()", "slice()"],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "The pop() method removes the last element from an array and returns that element.",
  },
  {
    question: "Which CSS property adds space inside an element's border?",
    options: ["margin", "padding", "spacing", "border-spacing"],
    correctIndex: 1,
    difficulty: "Easy",
    explanation:
      "Padding clears an area around the content within an element's border.",
  },
  {
    question: "Which tag is used to create a dropdown list in HTML?",
    options: [
      "&lt;list&gt;",
      "&lt;dropdown&gt;",
      "&lt;select&gt;",
      "&lt;input type='dropdown'&gt;",
    ],
    correctIndex: 2,
    difficulty: "Easy",
    explanation: "The <select> element is used to create a drop-down list.",
  },

  // ==========================================
  // MEDIUM (33 Questions)
  // ==========================================
  {
    question: "What is the default value of the CSS 'position' property?",
    options: ["relative", "fixed", "absolute", "static"],
    correctIndex: 3,
    difficulty: "Medium",
    explanation:
      "HTML elements are positioned static by default; they are not affected by top, bottom, left, and right properties.",
  },
  {
    question: "What does 'box-sizing: border-box;' do in CSS?",
    options: [
      "Adds a border to the box",
      "Includes padding and border in the element's total width and height",
      "Makes the box invisible",
      "Rounds the corners of the box",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "border-box tells the browser to account for any border and padding in the values you specify for an element's width and height.",
  },
  {
    question: "What is the difference between '==' and '===' in JavaScript?",
    options: [
      "They are exactly the same",
      "'==' checks value and type, '===' checks only value",
      "'==' checks only value, '===' checks value and type",
      "There is no '===' operator in JS",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The strict equality operator (===) checks whether its two operands are equal, returning a Boolean result, without type conversion.",
  },
  {
    question:
      "Which attribute is used to provide an advisory text about an element or its content in HTML?",
    options: ["tooltip", "title", "dir", "head"],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The title attribute specifies extra information about an element, often shown as a tooltip when the mouse moves over it.",
  },
  {
    question: "How do you select all p elements inside a div element in CSS?",
    options: ["div.p", "div + p", "div p", "div > p"],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The descendant selector (space) matches all elements that are descendants of a specified element.",
  },
  {
    question: "What is a closure in JavaScript?",
    options: [
      "A way to close the browser window",
      "A function bundled together with its lexical environment",
      "A blocked piece of code",
      "A method to end a loop",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "A closure gives you access to an outer function's scope from an inner function, created every time a function is created.",
  },
  {
    question: "Which tag is used to embed a video in HTML5?",
    options: [
      "&lt;movie&gt;",
      "&lt;media&gt;",
      "&lt;video&gt;",
      "&lt;embed&gt;",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The <video> tag is the standard HTML5 element used to embed video content in a document.",
  },
  {
    question: "What is the purpose of 'z-index' in CSS?",
    options: [
      "Controls the zoom level of an element",
      "Specifies the stack order of an element",
      "Adjusts the transparency of an element",
      "Rotates an element along the Z-axis",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The z-index property specifies the stack order of an element. An element with greater stack order is always in front of an element with a lower stack order.",
  },
  {
    question:
      "Which array method creates a new array populated with the results of calling a provided function on every element?",
    options: ["forEach()", "filter()", "map()", "reduce()"],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The map() method creates a new array populated with the results of calling a provided function on every element in the calling array.",
  },
  {
    question: "What is the purpose of the <meta> tag in HTML?",
    options: [
      "To display metadata on the webpage",
      "To provide structured metadata about the HTML document",
      "To link external CSS",
      "To create navigation menus",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The <meta> tag provides metadata about the HTML document (like character set, viewport settings, SEO descriptions) which is not displayed on the page.",
  },
  {
    question: "In CSS Flexbox, what does 'justify-content: center;' do?",
    options: [
      "Aligns items vertically in the center",
      "Centers the flex container on the page",
      "Aligns flex items centrally along the main axis",
      "Makes all flex items the same width",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "justify-content aligns the flexible container's items when the items do not use all available space on the main-axis.",
  },
  {
    question: "How do you stop event bubbling in JavaScript?",
    options: [
      "event.preventDefault()",
      "event.stop()",
      "event.cancelBubble()",
      "event.stopPropagation()",
    ],
    correctIndex: 3,
    difficulty: "Medium",
    explanation:
      "The stopPropagation() method of the Event interface prevents further propagation of the current event in the capturing and bubbling phases.",
  },
  {
    question:
      "Which HTML5 semantic element is used to define a standalone piece of content?",
    options: [
      "&lt;section&gt;",
      "&lt;div&gt;",
      "&lt;article&gt;",
      "&lt;aside&gt;",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The <article> element represents a self-contained composition in a document, page, application, or site, intended to be independently distributable or reusable.",
  },
  {
    question: "Which of the following is NOT a valid CSS length unit?",
    options: ["em", "vw", "rem", "xr"],
    correctIndex: 3,
    difficulty: "Medium",
    explanation:
      "'xr' is not a valid CSS unit. Common relative units are em, rem, vw, vh, and %.",
  },
  {
    question: "What will `console.log(typeof NaN);` output in JavaScript?",
    options: ["'NaN'", "'number'", "'undefined'", "'string'"],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "In JavaScript, NaN (Not-a-Number) is ironically classified as a 'number' type under the ECMAScript standard.",
  },
  {
    question: "What is the 'DOMContentLoaded' event?",
    options: [
      "Fires when all images and iframes have fully loaded",
      "Fires when the initial HTML document has been completely loaded and parsed",
      "Fires when the user closes the browser",
      "Fires before the DOM starts rendering",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "DOMContentLoaded fires when the HTML is completely parsed, without waiting for stylesheets, images, and subframes to finish loading.",
  },
  {
    question: "What does the CSS 'opacity' property do?",
    options: [
      "Changes the element's width",
      "Sets the transparency level of an element",
      "Adds a blur filter to the element",
      "Hides the element from screen readers",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The opacity property specifies the opacity/transparency of an element, where 0.0 is completely transparent and 1.0 is completely opaque.",
  },
  {
    question: "How do you check if a property exists in a JavaScript object?",
    options: [
      "obj.hasProperty('key')",
      "'key' in obj",
      "obj.exists('key')",
      "obj.contains('key')",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The 'in' operator returns true if the specified property is in the specified object or its prototype chain.",
  },
  {
    question: "What does the HTML <canvas> element do?",
    options: [
      "Displays vector graphics using XML",
      "Used to draw graphics on a web page via JavaScript",
      "Automatically renders 3D models",
      "Embeds an external website",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The <canvas> element is a container for graphics. You must use JavaScript to actually draw the graphics on it.",
  },
  {
    question:
      "In CSS, what is the difference between 'display: none' and 'visibility: hidden'?",
    options: [
      "There is no difference",
      "'display: none' removes the element from the document flow, 'visibility: hidden' hides it but keeps its space",
      "'visibility: hidden' removes the element from the flow, 'display: none' hides it but keeps its space",
      "'display: none' only works on text",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "'display: none' causes the browser to ignore the element completely. 'visibility: hidden' hides the element, but it still takes up space in the layout.",
  },
  {
    question: "What is the purpose of 'JSON.stringify()'?",
    options: [
      "Parses a JSON string into an object",
      "Converts a JavaScript object or value to a JSON string",
      "Validates if a string is valid JSON",
      "Encrypts a JSON object",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "JSON.stringify() converts a JavaScript object or value to a JSON string, optionally replacing values if a replacer function is specified.",
  },
  {
    question:
      "What CSS property is used to make a responsive image that scales down but never scales up larger than its original size?",
    options: [
      "width: 100%",
      "object-fit: cover",
      "max-width: 100%",
      "scale: responsive",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "Setting 'max-width: 100%' ensures the image scales down if the container is smaller, but never exceeds its original pixel width.",
  },
  {
    question:
      "What does 'this' keyword refer to in a regular JavaScript function (non-strict mode) called globally?",
    options: [
      "The function itself",
      "undefined",
      "The window (global) object",
      "null",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "In a regular function call in non-strict mode, 'this' defaults to the global object (window in a browser).",
  },
  {
    question:
      "Which HTML attribute specifies that an input field must be filled out before submitting the form?",
    options: ["validate", "required", "placeholder", "mandatory"],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The 'required' attribute is a boolean attribute that specifies that an input field must be filled out before submitting.",
  },
  {
    question:
      "What is the CSS pseudo-class used to style an element when a user clicks and holds down the mouse button on it?",
    options: [":focus", ":hover", ":visited", ":active"],
    correctIndex: 3,
    difficulty: "Medium",
    explanation:
      "The :active pseudo-class represents an element (such as a button) that is being activated by the user.",
  },
  {
    question:
      "Which JavaScript keyword is used to declare a block-scoped variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "'const' declares a block-scoped local variable, preventing reassignment and redeclaration.",
  },
  {
    question:
      "What is the function of the 'action' attribute in an HTML <form>?",
    options: [
      "Specifies the HTTP method to use",
      "Validates the form data before sending",
      "Specifies where to send the form-data when the form is submitted",
      "Executes a JavaScript function on submit",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "The action attribute defines the URL where the form data should be sent for processing.",
  },
  {
    question: "What is 'event delegation' in JavaScript?",
    options: [
      "Attaching an event listener to the document root only",
      "Passing events from child components to parent components in React",
      "Attaching a single event listener to a parent element to manage events for its children",
      "Creating custom events",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "Event delegation leverages event bubbling by attaching a single listener to a parent element, which fires when events occur on its descendant elements.",
  },
  {
    question: "What does the CSS property 'clear' do?",
    options: [
      "Removes the background color",
      "Specifies what should happen with the element that is next to a floating element",
      "Clears the browser cache",
      "Makes the element perfectly transparent",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The 'clear' property specifies whether an element can be next to floating elements that precede it or must be moved down (cleared) below them.",
  },
  {
    question: "What will `console.log(0 == false);` output?",
    options: ["true", "false", "ReferenceError", "undefined"],
    correctIndex: 0,
    difficulty: "Medium",
    explanation:
      "The loose equality operator (==) performs type coercion, and in JS, the number 0 is loosely equal to the boolean false.",
  },
  {
    question: "What is 'rem' relative to in CSS?",
    options: [
      "The viewport width",
      "The font-size of the parent element",
      "The font-size of the root element (<html>)",
      "The width of the container",
    ],
    correctIndex: 2,
    difficulty: "Medium",
    explanation:
      "'rem' stands for 'root em', meaning it is relative to the font-size of the root element (usually <html>).",
  },
  {
    question:
      "Which array method adds one or more elements to the beginning of an array?",
    options: ["push()", "unshift()", "shift()", "concat()"],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "The unshift() method adds one or more elements to the beginning of an array and returns the new length.",
  },
  {
    question: "What does 'preventDefault()' do?",
    options: [
      "Stops the event from bubbling up the DOM tree",
      "Prevents the default action the browser makes on that event",
      "Prevents variables from being reassigned",
      "Cancels a setTimeout loop",
    ],
    correctIndex: 1,
    difficulty: "Medium",
    explanation:
      "event.preventDefault() tells the user agent that if the event goes unhandled, its default action (like a link navigating or form submitting) should not be taken.",
  },

  // ==========================================
  // HARD (33 Questions)
  // ==========================================
  {
    question: "What is the result of `[] + []` in JavaScript?",
    options: ["undefined", "NaN", "'' (an empty string)", "[]"],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "When the + operator is used on arrays, JavaScript converts them to strings. An empty array becomes an empty string, so '' + '' results in ''.",
  },
  {
    question: "How does the CSS grid property 'grid-template-areas' work?",
    options: [
      "It randomly assigns grid items to areas",
      "It defines grid columns using fractions (fr)",
      "It names grid areas so they can be referenced by the 'grid-area' property on items",
      "It automatically calculates the gap between rows and columns",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "grid-template-areas allows you to layout a grid visually by assigning names to cells, which items can then occupy using 'grid-area: name'.",
  },
  {
    question:
      "What is the output of `console.log(1 < 2 < 3);` and `console.log(3 > 2 > 1);`?",
    options: ["true, true", "true, false", "false, false", "SyntaxError"],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "1 < 2 evaluates to true. Then true < 3 becomes 1 < 3, which is true. For the second: 3 > 2 evaluates to true. Then true > 1 becomes 1 > 1, which is false.",
  },
  {
    question:
      "What is the primary difference between HTML 'Local Storage' and 'Session Storage'?",
    options: [
      "Local Storage holds 5MB, Session Storage holds 10MB",
      "Session Storage data is sent to the server with every HTTP request",
      "Local Storage has no expiration time, Session Storage data is cleared when the page session ends",
      "There is no difference",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "Data in localStorage persists until explicitly deleted, whereas sessionStorage is cleared when the browser tab is closed.",
  },
  {
    question:
      "In CSS, what is the exact specificity weight of an inline style, an ID, a class, and an element selector respectively?",
    options: [
      "1000, 100, 10, 1",
      "100, 10, 1, 0",
      "0, 1, 10, 100",
      "Infinity, 100, 10, 1",
    ],
    correctIndex: 0,
    difficulty: "Hard",
    explanation:
      "Specificity is often calculated as a 4-part value: Inline styles (1,0,0,0), IDs (0,1,0,0), Classes/Attributes/Pseudo-classes (0,0,1,0), and Elements/Pseudo-elements (0,0,0,1).",
  },
  {
    question: "What is the concept of 'Hoisting' in JavaScript?",
    options: [
      "Moving variables to the end of a file to optimize speed",
      "JavaScript's default behavior of moving declarations to the top of the current scope before execution",
      "A CSS method to lift elements using z-index",
      "Lifting state up in a component tree",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Hoisting is JS's behavior of moving declarations (not initializations) to the top of their scope during the compilation phase.",
  },
  {
    question: "What does the HTTP header `Content-Security-Policy` (CSP) do?",
    options: [
      "Encrypts the HTML response",
      "Helps detect and mitigate certain types of attacks, including XSS and data injection",
      "Prevents the CSS from cascading",
      "Forces the browser to use HTTPS",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "CSP is an added layer of security that restricts the resources (like scripts or images) a browser is allowed to load for a given page.",
  },
  {
    question: "What is a JavaScript 'Promise'?",
    options: [
      "A guaranteed synchronous execution block",
      "An object representing the eventual completion or failure of an asynchronous operation",
      "A strictly typed variable",
      "A method to securely store user passwords",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "A Promise is a proxy for a value not necessarily known when the promise is created. It allows you to associate handlers with an async action's eventual success or failure.",
  },
  {
    question:
      "Which of the following creates a microtask in the JavaScript Event Loop?",
    options: [
      "setTimeout()",
      "setInterval()",
      "requestAnimationFrame()",
      "Promise.resolve().then()",
    ],
    correctIndex: 3,
    difficulty: "Hard",
    explanation:
      "Promise callbacks (.then, .catch, .finally) and MutationObserver callbacks are added to the Microtask Queue, which executes before the next Macro-task (like setTimeout).",
  },
  {
    question:
      "In CSS, what happens if an element has `position: absolute` and its parent has `position: static`?",
    options: [
      "It behaves like position: relative",
      "It positions itself relative to the parent anyway",
      "It positions itself relative to the nearest positioned ancestor (or the document body if none exist)",
      "It disappears from the DOM",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "An absolutely positioned element looks for the nearest ancestor with a position other than 'static' to use as its containing block.",
  },
  {
    question: "What is 'Currying' in JavaScript?",
    options: [
      "Formatting arrays into objects",
      "A technique of evaluating a function with multiple arguments into a sequence of functions with a single argument",
      "Adding CSS styles directly via JavaScript",
      "Caching API responses",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Currying transforms a function f(a, b, c) into f(a)(b)(c). It's a functional programming technique.",
  },
  {
    question:
      "What is the output of `console.log(0.1 + 0.2 === 0.3);` in JavaScript?",
    options: ["true", "false", "undefined", "TypeError"],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Due to floating-point precision issues in IEEE 754 standards, 0.1 + 0.2 results in 0.30000000000000004, which is not strictly equal to 0.3.",
  },
  {
    question:
      "Which HTML tag is used to specify a resource hint that tells the browser to download a resource in the background for future use?",
    options: [
      "&lt;link rel='prefetch'&gt;",
      "&lt;link rel='preload'&gt;",
      "&lt;meta name='prefetch'&gt;",
      "&lt;script async&gt;",
    ],
    correctIndex: 0,
    difficulty: "Hard",
    explanation:
      "prefetch tells the browser to fetch a resource that will probably be needed for the *next* navigation, while preload is for the *current* page.",
  },
  {
    question:
      "What is the difference between `apply()` and `call()` in JavaScript?",
    options: [
      "They are exactly the same",
      "`call()` takes arguments as an array, `apply()` takes them separately",
      "`apply()` takes arguments as an array, `call()` takes them separately",
      "`apply()` is asynchronous, `call()` is synchronous",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "Both invoke a function with a specified 'this' context, but call() accepts an argument list, while apply() accepts a single array of arguments.",
  },
  {
    question: "What does the CSS pseudo-class `:nth-child(2n+1)` target?",
    options: [
      "Every even child element",
      "Every odd child element",
      "Only the first child",
      "Every child from the 3rd element onwards",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "2n+1 matches the 1st, 3rd, 5th, etc., elements, which corresponds to all odd-numbered children.",
  },
  {
    question: "What is a 'Symbol' in JavaScript (ES6)?",
    options: [
      "A new string method",
      "A primitive data type used to create unique, immutable identifiers for object properties",
      "A graphical icon rendered in the browser",
      "A keyword used to define constants",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Symbols are unique, immutable primitive values used primarily as unique property keys to prevent name collisions in objects.",
  },
  {
    question: "What is the purpose of the Shadow DOM in Web Components?",
    options: [
      "To render 3D drop-shadows efficiently",
      "To encapsulate an element's styling and markup, keeping it isolated from the main document DOM",
      "To create a hidden backup of the DOM for recovery",
      "To speed up Virtual DOM reconciliation",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Shadow DOM allows hidden DOM trees to be attached to elements in the regular DOM tree, providing encapsulation for CSS and JavaScript.",
  },
  {
    question:
      "What is the output of: `const a = {}; const b = a; a.v = 1; b.v = 2; console.log(a.v);`?",
    options: ["1", "2", "undefined", "TypeError"],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Objects are assigned by reference. `b` points to the exact same object in memory as `a`. Changing `b.v` changes the shared object.",
  },
  {
    question: "What does the `Reflect` object do in JavaScript?",
    options: [
      "It creates a mirror copy of an object",
      "It provides built-in methods for interceptable JavaScript operations (like Proxy traps)",
      "It bounces HTTP requests back to the server",
      "It reverses strings",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Reflect is a built-in object that provides methods for interceptable JavaScript operations, often used in conjunction with Proxies.",
  },
  {
    question: "In CSS, what is the 'BFC'?",
    options: [
      "Basic Formatting Container",
      "Block Formatting Context",
      "Box Float Clearance",
      "Border Fill Color",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Block Formatting Context (BFC) is a part of the visual CSS rendering of a web page. It determines how elements are positioned and clear floats.",
  },
  {
    question:
      "Which of these is a valid way to deep clone a JavaScript object containing only primitive values?",
    options: [
      "Object.assign({}, obj)",
      "{ ...obj }",
      "JSON.parse(JSON.stringify(obj))",
      "obj.clone()",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "Object.assign and the spread operator only perform shallow clones. JSON parse/stringify handles deep cloning for objects without functions, dates, or undefined.",
  },
  {
    question: "What is a JavaScript Generator function?",
    options: [
      "A function that generates random numbers",
      "A function that can be paused and resumed using the 'yield' keyword",
      "A function that writes HTML to the DOM",
      "A factory function that creates objects",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Generators are functions marked with an asterisk (function*) that can exit and later re-enter their context, saving their variable bindings.",
  },
  {
    question: "What does `window.requestAnimationFrame()` do?",
    options: [
      "Requests a new iframe from the server",
      "Tells the browser you wish to perform an animation and requests a callback before the next repaint",
      "Records a video of the browser viewport",
      "Throttles network requests",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "It queues a function to be executed right before the browser performs the next repaint, providing smooth, synced animations.",
  },
  {
    question: "What is 'Debouncing' in JavaScript?",
    options: [
      "Ensuring a function is called at most once in a specified time period",
      "Delaying the execution of a function until a certain amount of time has passed since its last invocation",
      "Removing bouncing effects from CSS animations",
      "A method to prevent memory leaks",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "Debouncing enforces that a function won't be called again until a certain amount of time has passed without it being called (e.g., waiting for a user to stop typing).",
  },
  {
    question: "What does the HTML `contenteditable` attribute do?",
    options: [
      "Allows the user to execute JavaScript inside the element",
      "Specifies whether the content of an element is editable by the user",
      "Encrypts the element's content",
      "Validates form inputs automatically",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "When set to 'true', contenteditable turns almost any HTML element into an editable text area.",
  },
  {
    question: "In CSS, what does `will-change` do?",
    options: [
      "Triggers a JavaScript event when CSS changes",
      "Hints to browsers how an element is expected to change, allowing optimizations before the element is actually changed",
      "Forces an element to animate",
      "Changes the DOM structure dynamically",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "It provides a performance hint to the browser, allowing it to set up hardware acceleration or allocate memory ahead of time.",
  },
  {
    question:
      "What is the output of `console.log(typeof NaN === typeof Infinity);`?",
    options: ["true", "false", "undefined", "TypeError"],
    correctIndex: 0,
    difficulty: "Hard",
    explanation:
      "Both typeof NaN and typeof Infinity evaluate to the string 'number', making the strict equality check true.",
  },
  {
    question: "What is 'Temporal Dead Zone' (TDZ) in JavaScript?",
    options: [
      "The time it takes for garbage collection to run",
      "The state where variables declared with let/const cannot be accessed before their initialization",
      "A timezone mismatch error in the Date object",
      "The delay in setTimeout",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "TDZ is the period between entering scope and being declared where let and const variables cannot be accessed, throwing a ReferenceError if attempted.",
  },
  {
    question: "What is the purpose of the JavaScript `Proxy` object?",
    options: [
      "To route network requests through a proxy server",
      "To intercept and define custom behavior for fundamental operations like property lookup, assignment, enumeration, etc.",
      "To hide the user's IP address",
      "To mock backend databases",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "A Proxy allows you to create a 'wrapper' object that intercepts operations on a target object, useful for validation, logging, or reactive data binding.",
  },
  {
    question: "What does the `Array.prototype.flat()` method do?",
    options: [
      "Removes all elements from an array",
      "Sorts an array alphabetically",
      "Creates a new array with all sub-array elements concatenated into it recursively up to the specified depth",
      "Removes duplicate values from an array",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "flat() is used to 'flatten' nested arrays into a single-level array (e.g., [1, [2, 3]].flat() becomes [1, 2, 3]).",
  },
  {
    question:
      "Which of the following is true about HTTP/2 compared to HTTP/1.1?",
    options: [
      "HTTP/2 is text-based while HTTP/1.1 is binary",
      "HTTP/2 requires WebSockets for all communication",
      "HTTP/2 uses multiplexing, allowing multiple requests and responses over a single TCP connection",
      "HTTP/2 does not support headers",
    ],
    correctIndex: 2,
    difficulty: "Hard",
    explanation:
      "Multiplexing solves the head-of-line blocking problem in HTTP/1.1 by allowing multiple parallel requests over a single connection.",
  },
  {
    question: "How does the `calc()` function work in CSS?",
    options: [
      "It executes JavaScript calculations inside CSS",
      "It allows you to perform calculations to determine CSS property values, mixing different units",
      "It calculates the aspect ratio of images automatically",
      "It counts the number of elements on the page",
    ],
    correctIndex: 1,
    difficulty: "Hard",
    explanation:
      "calc() lets you perform math operations on CSS values, like `width: calc(100% - 50px)`, seamlessly mixing relative and absolute units.",
  },
  {
    question: "What is 'CORS' in web development?",
    options: [
      "Cross-Origin Resource Sharing",
      "Cascading Object Routing System",
      "Client Object Request Storage",
      "Cross-Object Runtime Scripting",
    ],
    correctIndex: 0,
    difficulty: "Hard",
    explanation:
      "CORS is an HTTP-header based mechanism that allows a server to indicate any origins (domain, scheme, or port) other than its own from which a browser should permit loading resources.",
  },
];
