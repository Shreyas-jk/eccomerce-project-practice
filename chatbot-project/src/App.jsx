import { useState } from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessagesMap } from './components/ChatMessageMap';
import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState([{
          message: 'Hello Chatbot', 
          sender: 'user',
          id: crypto.randomUUID()
        }, {
          message: 'Hello! How can I help you?',
          sender: 'robot',
          id: crypto.randomUUID()
        }, {
          message: "Can you help me get today's date",
          sender: 'user',
          id: crypto.randomUUID()
        }, {
          message: 'Today is december 21',
          sender: 'robot',
          id: crypto.randomUUID()
        }
    ]);

  return(
    <div className='app-container'>
      <ChatMessagesMap 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
      <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
        </div>
  );
}

export default App
