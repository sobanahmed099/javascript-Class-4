let student =[];
let person = new Object();

var stringArray = ["Apple"];
var numberArray = [45];
let booleanArray = [true, false, true, true];
let mixedArray = ['Apple', 25, true, ];
var education = "Qualifications <br><br> 1) SSC <br> 2) HSC <br> 3) BSC <br> 4) BS <br> 5) BCOM <br> 6) MS <br> 7) M-Phil <br>8) PHD<br><br>"
document.write(education);



var studentName = ["Micheal", "John", "Tom"]
var studentScore = [320 , 230 , 480 ]
var per1 = (studentScore[0]*100)/500
var per2 = (studentScore[1]*100)/500
var per3 = (studentScore[2]*100)/500

document.write("Score of Micheal is "  +  studentScore[0] +  ".  Percentage : "  + per1 +  "% <br>"  );
document.write("Score of John is "  +  studentScore[1] +  ".  Percentage : "  + per2 +  "% <br>"  );
document.write("Score of Tom is "  +  studentScore[2] +  ".  Percentage : "  + per3 +  "% <br>"  );


var colorNames = ["   Red   ","  Green   ","    Blue    ", "  Yellow   ",  "  Black  ", "  Orange   ", "   Sky Blue     ", "  Brown    ", "  Grey      ", "  Pink    ", "  White   ", ]
document.write("<br><br>Original Colors:" + colorNames );

var newColor = prompt("What color you want to add to the beginning ..??");
colorNames.unshift(newColor)
document.write("<br><br>Updated Colors : " +colorNames  );

var secoundnewColor = prompt("What color you want to add to the end ..??");
colorNames.push(secoundnewColor)
document.write("<br><br>Updated Colors : " +colorNames  );

var thirdnewColor = prompt("Which two more colors you want to add at the beginning...? ");
colorNames.unshift(thirdnewColor)
document.write("<br><br>Updated Colors : " +colorNames  );


colorNames.pop()
document.write("<br> <br> Colors After Deleting:     "  +colorNames );

var index = +prompt("At which index you want to add a color like (0,1,2,3..)")
var colour = prompt("Enter the color name that you want to add on mentioned index ")
colorNames.splice(index,0,colour)
document.write("<br><br> Updated Colors:   " + colorNames)

var deleteindex =+prompt("From Which index number  you want to delete..? like (0,1,2,3..) ")
var deletecolor =+ prompt("How far do you want to delete from index number " + deleteindex )
colorNames.slice(deleteindex,deletecolor )
document.write("<br><br><br> Final Colors Names: " + colorNames)


var numbers = [320, 120, 480, 230];
numbers.sort(function(a, b){
  return a - b;   
});
document.write("<br></br>" + numbers);


var cities =[ "  Karachi  ", "  Lahore  ", "  Rawalpindi  ", "  Islamabad  ", "  Quetta  "]
document.write("<br><br>Cities list:  " +cities)
var selectedCities = ["  Karachi  ","  Islamabad  ","  Quetta <br> ",]
document.write("<br><br>Selected Cities:  " +selectedCities )



var arr =["<br> Devices: <br> Keyboard, mouse, printer , Monitor <br><br> Out:<br> Mouse <br> Out:<br> Printer<br> Out: <br>Montor <br> "]
document.write(arr);


var arr1 =["<br> Devices: <br> Keyboard, mouse, printer , Monitor <br><br> Out:<br> Monitor <br> Out:<br> Printer<br> Out: <br>Mouse <br> Keybord <br> "]
document.write(arr1);


