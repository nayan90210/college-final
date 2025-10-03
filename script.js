//this function called pickCollege takes two parameters (location and tuition)
function pickCollege(Location, Tuition){

//this makes a variable called "college" and sets it equal to an empty string
  var college = "";

//this is a conditional statement to determine the college based on user inputs
  if (Location == "In State" && Tuition == 0) {
    college = "Norfolk State University";
  } else if (Location == "In State" && Tuition == 10001) {
    college = "University of Virginia";
  } else if (Location == "In State" && Tuition == 30001) {
    college = "William & Mary";
  } else if (Location == "In State" && Tuition == 50000) {
    college = "Washington and Lee University";
  } else if (Location == "Out of state" && Tuition == 0) {
    college = "Mississippi Valley State University";
  } else if (Location == "Out of state" && Tuition == 10001) {
    college = "University of Florida";
  } else if (Location == "Out of state" && Tuition == 30001) {
    college = "University of North Carolina at Chapel Hill";
  } else {
    college = "University of Stanford";
  }

  //this returns the college name
  return college;
}

  //this function runs when the "find my college" button is pressed
  function getCollege(){
  var numberOfSchools = 8;

  //takes the user input from the Location and Tuition dropdowns
  var Location = document.getElementById("Location").value;
  console.log(Location);

  var Tuition = document.getElementById("Tuition").value;
  console.log(Tuition);

  //this calls the pickCollege function and sets the result equal to the variable "college"
  var college = pickCollege(Location, Tuition);

  //this is a variable called "output" and it is equal to an empty string
  var output = "";

  //this prints the college on the screen using the "output" id.
  output = "Your perfect college is " + college + ".";

  //This sets the results to display on the screen
  document.getElementById("output").innerHTML = output;

  //prints the college to the console so I can check my work
  console.log(college);

  //this makes it so an image of campus appears based on the college the user will attend
  var img = "";
  if (college == "Norfolk State University") {
    img = "nsu.jpg";
  } else if (college == "University of Virginia") {
    img = "uva.jpg";
  } else if (college == "William & Mary") {
    img = "w&m.jpg";
  } else if (college == "Washington and Lee University") {
    img = "wlu.jpg";
  } else if (college == "Mississippi Valley State University") {
    img = "mvsu.jpg";
  } else if (college == "University of Florida") {
    img = "ufl.jpg";
  } else if (college == "University of North Carolina at Chapel Hill") {
    img = "unc.jpeg";
  } else {
    img = "stanford.jpg";
  }
  document.getElementById("campusImage").src = img;


}