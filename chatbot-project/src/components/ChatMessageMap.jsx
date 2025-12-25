import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';

export function ChatMessagesMap({chatMessages}){
  const ChatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = ChatMessagesRef.current;
    if(containerElem){
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  },[chatMessages]);

  return(
    <div className='chat-message-container'
      ref={ChatMessagesRef}>
        {chatMessages.map((chatMessages) => {
          return(
            <ChatMessage 
              message={chatMessages.message}
              sender={chatMessages.sender}
              key={chatMessages.id}
            />
          );
        })
      }
    </div>
  );
}