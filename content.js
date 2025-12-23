const msgsend = `Saa, sashin kono o mawatte no chokusen`; 

let isRunning = false;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function clearInput(element) {
  element.focus();
  document.execCommand('selectAll', false, null);
  document.execCommand('delete', false, null);
}

async function pressShiftEnter(element) {
  const eventDown = new KeyboardEvent('keydown', {
    bubbles: true, cancelable: true, 
    key: 'Enter', code: 'Enter', keyCode: 13, which: 13, 
    shiftKey: true 
  });
  element.dispatchEvent(eventDown);
  await sleep(20);
}

async function sendMsg(message) {
  const inputSelector = 'div[contenteditable="true"][role="textbox"]';
  const inputBox = document.querySelector(inputSelector);
  if (!inputBox) return false;

  inputBox.focus();
  
  clearInput(inputBox);
  await sleep(50);

  const lines = message.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line) {
        document.execCommand('insertText', false, line);
    }
    if (i < lines.length - 1) {
        await pressShiftEnter(inputBox);
    }
  }

  await sleep(200); 
  const enterEvent = new KeyboardEvent('keydown', {
    bubbles: true, cancelable: true, 
    key: 'Enter', code: 'Enter', keyCode: 13, which: 13,
    shiftKey: false 
  });
  inputBox.dispatchEvent(enterEvent);
  
  return true; 
}

async function startSpamLoop(btn) {
  let count = 1;

  while (isRunning) {
    const invisibleChar = '\u200B'.repeat(count % 10); 
    const finalMessage = `${msgsend}${invisibleChar}`;

    const success = await sendMsg(finalMessage);

    if (success) {
      btn.innerText = `Sending... #${count}`;
      count++;
    } else {
      isRunning = false;
      alert("Lỗi kết nối ô chat!");
      break;
    }

    await sleep(1); 
  }

  resetButton(btn);
}

function resetButton(btn) {
  btn.innerText = "Start"; 
  btn.style.backgroundColor = '#0084ff'; 
  isRunning = false;
}

function createFloatingButton() {
  if (document.getElementById('my-spam-btn')) return;
  const btn = document.createElement('button');
  btn.id = 'my-spam-btn';
  btn.innerText = "Start";
  Object.assign(btn.style, {
    position: 'fixed', bottom: '20px', right: '20px', zIndex: '9999',
    padding: '12px 24px', backgroundColor: '#0084ff', color: 'white',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
  });
  btn.onclick = () => {
    if (!isRunning) {
      isRunning = true;
      btn.style.backgroundColor = '#fa3e3e';
      startSpamLoop(btn);
    } else {
      isRunning = false;
      btn.innerText = "Stop";
    }
  };
  document.body.appendChild(btn);
}
createFloatingButton();