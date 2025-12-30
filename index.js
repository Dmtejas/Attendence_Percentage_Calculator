function calculate() {
  const radiocurrent = document.getElementById(`current-id`);
  const radiobunakable = document.getElementById(`absent-id`);
  if(radiocurrent.checked) {
    let tnc = Number(document.getElementById(`total-id`).value);
    let attended = Number(document.getElementById(`commenced-id`).value);
    let percentage = (attended/tnc) * 100;
    percentage = percentage.toFixed(3);
    if(percentage >= 90) {
      document.getElementById(`result-id`).textContent = `${percentage}% !! Did you rent a flat in the college or what?🤔`;
    }
    else if(percentage  >= 85 && percentage <= 89) {
      document.getElementById(`result-id`).textContent = `${percentage}% !!Not too high to be called a nerd, not too low to get a warning letter. Genius!😎`;
    }
    else if(percentage >= 75 && percentage <=84) {
      document.getElementById(`result-id`).textContent = `${percentage}% !! So close! Hope that nap was worth it😂`;
    }
    else {
      document.getElementById(`result-id`).textContent = `${percentage}% !! Attendence is looking like a stock market crash😭`;
    }
   
  }
  else if(radiobunakable.checked) {
    let C = Number(document.getElementById(`total-id`).value);
    let A = Number(document.getElementById(`commenced-id`).value);
    let T = Number(document.getElementById(`yet-id`).value);
    let R = T - C;
    let Y = Math.floor((0.85*T) - A);
    if(Y < R) {
      document.getElementById(`result-id`).textContent = `You must attend at least of ${Y} more classes😍`;
    }
    else {
      document.getElementById(`result-id`).textContent = `Falling short of 85%!! It's time to print a medical certificate😬`;
    }

  }

}