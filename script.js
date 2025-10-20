let important=document.getElementById("important");
const GPA=document.getElementById("GPA");
function moresubjects() {
    const plzwork = document.createElement('input');
    const form=document.getElementsByTagName("form")[0];
    plzwork.setAttribute("type","number");
    plzwork.setAttribute("class","grade");
    plzwork.setAttribute("min","50")
    plzwork.setAttribute("max","110")
    plzwork.setAttribute("placeholder","Grade Percentage")
    plzwork.setAttribute("step","0.1")


    form.appendChild(plzwork);
}
function lessubjects() {
   document.getElementsByClassName("grade")[document.getElementsByClassName("grade").length-1].remove();
}
function appendtodisplay(e){
    e.preventDefault();
    var total=0;
    for (let i = 0; i < document.getElementsByClassName("grade").length; i++) {
        var num=parseFloat(document.getElementsByClassName("grade")[i].value);

        if (!isNaN(num)) {
            if (num<50){
                document.getElementsByClassName("grade")[i].value=50;
                total+=50
            }else if(num>110) {
                document.getElementsByClassName("grade")[i].value = 110;
                total += 110
            }else{
                total+=num


            }
        }


    }

        important.value=(total/document.getElementsByClassName("grade").length).toFixed(1);



}
function calculateGPA(){
    GPA.value = ((important.value / 100) * 4.33).toFixed(2);
    if (important.value<50){
        GPA.value=0.00;
    }
    if (important.value>=50 && important.value<69.5){
        GPA.value=1.00;
    }

}
const calc=document.getElementById("dosumrandomshitidk")
calc.addEventListener("click", appendtodisplay);
calc.addEventListener("click", calculateGPA);
document.getElementById("h").addEventListener("click", moresubjects);
document.getElementById("i").addEventListener("click", lessubjects);

// i forgot all my js knwoledge
//can u work on css plz, I kinda suck at it
// me too, i js copied the css stuff from ms laughlin and i forgot most of it now
// but i can go back and check everything
//first create a css file
// i cant find css option
//it's right there