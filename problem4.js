/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var lower = fileName.toLowerCase();
var extension = lower.split('.').pop();

if (extension === "pdf" || extension === "docx" || fileName[0] === "#"){
    console.log("Store");
}else{
    console.log("Delete");
}