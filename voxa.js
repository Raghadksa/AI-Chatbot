// ============================================================
// voxa.js — منطق المساعد الصوتي (يعمل في المتصفح)
// ============================================================


const micBtn = document.getElementById("micBtn");
const micIcon = document.getElementById("micIcon");
const chatLog = document.getElementById("chatLog");
const statusText = document.getElementById("statusText");


// رابط الخادم الخلفي PHP + Cohere
const BACKEND_URL = "api/assistant.php";


// اللغة المستخدمة للصوت
const LANG = "ar-SA";


let isListening = false;



// --------------------------------------------------------
// 1) Speech To Text
// --------------------------------------------------------

const SpeechRecognitionAPI =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;



if (!SpeechRecognitionAPI) {


  statusText.textContent =
    "متصفحك لا يدعم التعرف على الصوت. جرّب Chrome أو Edge.";


  micBtn.disabled = true;



} else {



  const recognition =
    new SpeechRecognitionAPI();



  recognition.lang = LANG;

  recognition.interimResults = true;

  recognition.continuous = true;

  recognition.maxAlternatives = 1;



  micBtn.addEventListener("click", () => {


    if (isListening) {

      recognition.stop();

      return;

    }



    try {

      recognition.start();

    } catch (err) {

      console.error(
        "تعذر بدء الاستماع:",
        err
      );

    }


  });





  recognition.onstart = () => {


    isListening = true;


    micBtn.classList.add("listening");


    micIcon.textContent = "⏹️";


    statusText.textContent =
      "أستمع الآن... تحدث بحرية";


  };





  recognition.onend = () => {


    isListening = false;


    micBtn.classList.remove("listening");


    micIcon.textContent = "🎤";


    statusText.textContent =
      "اضغط على الميكروفون وابدأ الحديث";


  };





  recognition.onerror = (event) => {


    console.error(
      "خطأ في التعرف على الصوت:",
      event.error
    );


    statusText.textContent =
      "لم أستطع سماعك، حاول مرة أخرى";


  };






  recognition.onresult = async (event) => {



    const last =
      event.results.length - 1;



    if (!event.results[last].isFinal)
      return;




    const userText =
      event.results[last][0].transcript;



    if (!userText)
      return;





    addMessage(
      "user",
      userText
    );





    const thinkingEl =
      addMessage(
        "bot",
        "...يفكر",
        {
          thinking: true
        }
      );






    try {



      const reply =
        await askAssistant(userText);



      thinkingEl.remove();



      addMessage(
        "bot",
        reply
      );



      speak(reply);




    } catch (err) {



      console.error(err);



      thinkingEl.remove();



      addMessage(
        "bot",
        "خطأ: " + err.message
      );



    }



  };



}





// --------------------------------------------------------
// 2) الاتصال بـ PHP + Cohere API
// --------------------------------------------------------


async function askAssistant(prompt) {



  const res =
    await fetch(
      BACKEND_URL,
      {

        method: "POST",

        headers: {

          "Content-Type":
            "application/json"

        },


        body:
          JSON.stringify(
            {
              prompt: prompt
            }
          )

      }
    );





  if (!res.ok) {


    const errorText =
      await res.text();



    throw new Error(errorText);


  }





  const data =
    await res.json();





  return (
    data.reply ||
    "لم يصل رد من الخادم."
  );



}





// --------------------------------------------------------
// 3) Text To Speech
// --------------------------------------------------------


function speak(text) {



  if (
    !("speechSynthesis" in window)
  )

    return;





  window.speechSynthesis.cancel();





  const utterance =
    new SpeechSynthesisUtterance(text);





  utterance.lang = LANG;


  utterance.rate = 1;





  window.speechSynthesis.speak(
    utterance
  );



}





// --------------------------------------------------------
// أدوات واجهة الدردشة
// --------------------------------------------------------


function addMessage(
  role,
  text,
  opts = {}
) {



  const el =
    document.createElement("div");





  el.className =
    `message ${role}${
      opts.thinking
        ? " thinking"
        : ""
    }`;





  const p =
    document.createElement("p");





  p.textContent = text;





  el.appendChild(p);





  chatLog.appendChild(el);





  chatLog.scrollTop =
    chatLog.scrollHeight;





  return el;



}