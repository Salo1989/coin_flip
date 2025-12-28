$("title").text("🪙 Coin Flip Game");
$(function(){
    $('#flip').on("click",function(){
        $("#coin").css("transform","rotateY(360deg)");// make coin spin
        setTimeout(()=>{
            const heads = Math.random() < 0.5;
            $("#coin").attr("src", heads ? "heads.jpg" : "tails.jpg");
            $("#result").text(heads ? "It's Heads!" : "It's Tails!");
            $("body").hide().fadeIn(1000);
        }, 600);// wait for spin to finish
    });
});

$(".rps").on("click", function(){
  const moves = ["rock","paper","scissors"];
  const player = $(this).data("move");
  $(this).css("opacity","1").css("box-shadow","0 0 15px lime");
  const cpu = moves[Math.floor(Math.random() * 3)];
  $("#rps-result").text("🤔 CPU is thinking...");

  const msg = player === cpu
    ? "🤝 Tie!"
    : ((player === "rock" && cpu === "scissors") ||
       (player === "paper" && cpu === "rock") ||
       (player === "scissors" && cpu === "paper"))
      ? "🎉 You Win!" : "😞 You Lose!";

  // dim all images
  $(".rps").css("opacity","0.5"); 

  // after short delay, show CPU choice + result
  setTimeout(() => {
    $(`.rps[data-move='${cpu}']`).css("opacity","1");
    $("#rps-result").text(`You chose ${player}, CPU chose ${cpu}. ${msg}`);
  }, 800);
});

$("title").text(" Guess the Number Game 🎯");
let num = Math.floor(Math.random()*10)+1;

$("#guess").on("click", function() {
    const g = parseInt($("#number").val());
    $("#guessResult").text(g===num?"🎉 Correct!":"❌ Wrong! The number was "+num);  
    if(g===num) num = Math.floor(Math.random()*10)+1;
});

$("title").text("Dice Roller 🎲");
$("#roll").on("click",()=>{
  const n = Math.floor(Math.random()*6)+1; // random 1–6
  $("#dice").attr("src",`dice${n}.jpg`);   // match dice photo to roll number
  $("#diceResult").text(
    n >= 4 
    ? `🎉 You rolled a ${n} — You Win!` 
    : `😞 You rolled a ${n} — Try Again!`
  );
});
$("title").text("Cards Game 🃏");

$("#flipCards").on("click", () => {
  const order = ["two","king"];          // <-- adjust if your names differ];
  const pick = () => order[Math.floor(Math.random()*order.length)];
  const file = n => `${n.toLowerCase()}.jpg`;   // <-- adjust if your names differ

  const c1 = pick(), c2 = pick();
  $("#card1").attr("src", file(c1));            // sets FIRST image
  $("#card2").attr("src", file(c2));            // sets SECOND image

  const v = s => order.indexOf(s);
  $("#cardResult").text(
    v(c1)===v(c2) ? "🤝 It's a tie!"
    : v(c1)>v(c2) ? `🎉 Card 1 (${c1.toUpperCase()}) is higher!`
    : `🔻 Card 2 (${c2.toUpperCase()}) is higher!`
  );
});

