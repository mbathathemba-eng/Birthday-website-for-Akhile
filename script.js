// ------------------------------
// Birthday Quiz Game
// ------------------------------

const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const ending = document.getElementById("ending");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const questionTitle = document.getElementById("questionTitle");
const answers = document.getElementById("answers");
const calendar = document.getElementById("calendarSection");

let question = 0;

const questions = [
{
    title:"1. What's your favourite cake flavour? 🎂",
    options:["Vanilla","Chocolate"]
},
{
    title:"2. When did we meet? ❤️",
    calendar:true
},
{
    title:"3. Which boba flavour would you choose? 🧋",
    options:["Chocolate","Vanilla"]
},
{
    title:"4. Which one is true? 💕",
    options:[
        "I really love you",
        "I really, really, really, really, really, really, really, really, really, really, really, really, really, really love you ❤️"
    ]
}
];

startBtn.onclick = () => {

    welcome.classList.add("hidden");
    quiz.classList.remove("hidden");

    loadQuestion();

};

function loadQuestion(){

    answers.innerHTML="";
    calendar.classList.add("hidden");

    const q=questions[question];

    questionTitle.innerHTML=q.title;

    if(q.calendar){

        calendar.classList.remove("hidden");

        return;

    }

    q.options.forEach(option=>{

        const button=document.createElement("button");

        button.innerText=option;

        button.onclick=()=>answer(option);

        answers.appendChild(button);

    });

}

function answer(choice){

    // Question 1

    if(question===0){

        if(choice==="Vanilla"){

            celebrate("Correct! I knew you'd get that one ❤️");

            question++;

            setTimeout(loadQuestion,1800);

        }else{

            alert("❌ Wrong! Nice try... I know you better than that 😂");

        }

    }

    // Question 3

    else if(question===2){

        if(choice==="Chocolate" || choice==="Vanilla"){

            alert("🙅 No, no, no, no, no!");

            if(!document.getElementById("strawberry")){

                const strawberry=document.createElement("button");

                strawberry.id="strawberry";

                strawberry.innerText="🍓 Strawberry";

                strawberry.style.marginTop="20px";

                strawberry.onclick=()=>{

                    celebrate("YES!! 🍓 That's the correct answer!");

                    question++;

                    setTimeout(loadQuestion,1800);

                };

                answers.appendChild(document.createElement("br"));
                answers.appendChild(strawberry);

            }

        }

    }

    // Question 4

    else if(question===3){

        if(choice.startsWith("I really, really")){

            celebrate("Exactly ❤️ There was never another right answer.");

            setTimeout(()=>{

                quiz.classList.add("hidden");
                ending.classList.remove("hidden");

            },2200);

        }else{

            alert("😂 Close... but that's not enough love.");

        }

    }

}

// Calendar

document.querySelectorAll(".calendar div").forEach(day=>{

    day.onclick=()=>{

        if(day.innerText==="6"){

            celebrate("That's right! ❤️ That's where our story began.");

            question++;

            setTimeout(loadQuestion,1800);

        }else{

            alert("😊 Hmm... not quite. Try again!");

        }

    };

});

// Celebration

function celebrate(message){

    alert(message);

    for(let i=0;i<25;i++){

        createHeart();

    }

}

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.top="90vh";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),4000);

}

// Restart

restartBtn.onclick=()=>{

    question=0;

    ending.classList.add("hidden");

    welcome.classList.remove("hidden");

};