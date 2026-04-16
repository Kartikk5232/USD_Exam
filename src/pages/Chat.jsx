import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Input } from '../components/shared/Input';
import { Button } from '../components/shared/Button';
import { Send } from 'lucide-react';

export const Chat = () => {
  const { currentUser } = useAppContext();

  if (!currentUser) return <div className="container py-5 text-center">Please login to view messages.</div>

  return (
    <div className="container py-4 chat-page h-full">
      <div className="chat-layout grid" style={{ gridTemplateColumns: '1fr 3fr', gap: '1rem', height: '100%' }}>
        <aside className="chat-sidebar card p-0 overflow-hidden flex flex-col">
          <div className="p-3 border-b bg-muted"><h3 className="m-0">Messages</h3></div>
          <div className="chat-contact-list flex-1 overflow-y-auto">
             <div className="contact-item p-3 border-b flex items-center gap-2 cursor-pointer active-chat bg-primary bg-opacity-10">
                <div className="avatar bg-gray-300 rounded-full w-10 h-10 flex-shrink-0"></div>
                <div>
                   <h4 className="m-0 text-sm">John Admin</h4>
                   <p className="m-0 text-xs text-muted truncate">Sure, let's schedule a call...</p>
                </div>
             </div>
          </div>
        </aside>
        <main className="chat-window card p-0 flex flex-col h-full object-cover">
          <div className="chat-header p-3 border-b flex items-center gap-2">
            <h3 className="m-0">John Admin</h3>
          </div>
          <div className="chat-messages p-4 flex-1 overflow-y-auto bg-gray-50 flex flex-col gap-3">
             <div className="msg-bubble incoming bg-white p-3 rounded-tr-xl rounded-b-xl max-w-md shadow-sm border border-gray-100 self-start">
               Hi! I saw you applied for our position.
             </div>
             <div className="msg-bubble outgoing bg-blue-500 text-white p-3 rounded-tl-xl rounded-b-xl max-w-md shadow-sm self-end">
               Yes, I'm very interested. Can we discuss the details?
             </div>
             <div className="msg-bubble incoming bg-white p-3 rounded-tr-xl rounded-b-xl max-w-md shadow-sm border border-gray-100 self-start">
               Sure, let's schedule a call for tomorrow.
             </div>
          </div>
          <div className="chat-input p-3 border-t flex items-center gap-2 bg-white">
            <Input placeholder="Type a message..." className="flex-1 m-0" />
            <Button variant="primary" className="px-3"><Send size={18} /></Button>
          </div>
        </main>
      </div>
    </div>
  );
};
