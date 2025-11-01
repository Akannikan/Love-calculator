function calculateLove(){

  const name1 = document.getElementById("name1").value.trim();
  const name2 = document.getElementById("name2").value.trim();
 
  if(name1==="" || name2===""){
    alert( "Please fill in the fields");
  } else{

    const LovePercentage = Math.floor(Math.random() * 101);

    const result = document.getElementById("result");

    result.innerHTML = `${name1} and ${name2}'s love percentage is ${LovePercentage} %` ;

    if(LovePercentage < 30){
      result.innerHTML += "<br> Not so great😜 keep looking 🤳" 
    } else if(LovePercentage >= 30 && LovePercentage < 70){
      result.innerHTML += "<br> There is potential. You need to give it a shot 💕" 
    } else{
      result.innerHTML += "<br> Great Match. Love is in the air  ❤💋🥰" 
    }
  }

}