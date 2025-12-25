import { useState } from 'react';
import {Chatbot} from 'supersimpledev';

export function ChatInput({chatMessages,setChatMessages}){
  const [inputText, setInputText] = useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }

  function sendMessage(){
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];
    setChatMessages(newChatMessages);

    const result = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: result,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ])
      setInputText('');
  }

  function sendMessageKey(event){
    event.key === 'Enter' ? sendMessage() : null;
    event.key === 'Escape' ? setInputText('') : null;
  }

  return (
      <div className='chat-input-container'>
        <input 
          placeholder="Send a message to Chatbot" 
          size="30"
          onChange={saveInputText}
          onKeyDown={sendMessageKey}
          value={inputText}
          className="chat-input"
      />

      <button onClick={sendMessage} className='send-button'> 
        Send
      </button>
    </div>
  );
}