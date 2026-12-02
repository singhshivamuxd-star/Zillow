import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';

export function MessagesScreen() {
  const navigate = useNavigate();
  const {
    conversations,
    properties,
    sendMessage,
    markConversationRead,
    markAllMessagesRead,
  } = useApp();
  const [selectedId, setSelectedId] = useState(conversations[0]?.id);
  const [draft, setDraft] = useState('');
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const unreadCount = conversations.filter((c) => c.unread).length;
  const activeConv =
    conversations.find((c) => c.id === selectedId) || conversations[0];
  const refProperty =
    properties.find((p) => p.id === activeConv?.propertyId) || properties[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeConv) return;
    sendMessage(activeConv.id, draft);
    setDraft('');
  };

  return (
    <div className="px-4 pt-2 pb-6 space-y-4">
      {/* Clean Mobile Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => (mobileShowChat ? setMobileShowChat(false) : navigate(-1))}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#EEF2F6] text-slate-800 shadow-sm hover:border-[#FF385C]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-slate-900 leading-tight truncate">
              {mobileShowChat && activeConv ? activeConv.agentName : 'Messages'}
            </h1>
            <p className="text-[11px] text-slate-500 truncate">
              {mobileShowChat && refProperty
                ? refProperty.address
                : `${unreadCount} ${unreadCount === 1 ? 'unread chat' : 'unread chats'}`}
            </p>
          </div>
        </div>

        {unreadCount > 0 && !mobileShowChat && (
          <button
            type="button"
            onClick={markAllMessagesRead}
            className="inline-flex items-center gap-1 rounded-full bg-[#FF385C]/10 px-3 py-1.5 text-[11px] font-semibold text-[#FF385C] hover:bg-[#FF385C] hover:text-white transition-colors shrink-0 whitespace-nowrap"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </button>
        )}
      </div>

      {/* Conversation List */}
      {!mobileShowChat ? (
        <div className="space-y-2.5">
          {conversations.map((conv) => {
            const prop = properties.find((p) => p.id === conv.propertyId);
            const lastMsg = conv.messages[conv.messages.length - 1];

            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => {
                  setSelectedId(conv.id);
                  markConversationRead(conv.id);
                  setMobileShowChat(true);
                }}
                className={cn(
                  'w-full text-left flex items-start gap-3 rounded-[18px] p-3.5 border transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.03)]',
                  conv.unread
                    ? 'bg-[#FF385C]/5 border-[#FF385C]/25'
                    : 'bg-white border-[#EEF2F6] hover:border-slate-300'
                )}
              >
                <img
                  src={conv.agentAvatar}
                  alt={conv.agentName}
                  className="h-11 w-11 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {conv.agentName}
                    </p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] text-slate-400">
                        {conv.lastUpdated}
                      </span>
                      {conv.unread && <span className="h-2 w-2 rounded-full bg-[#FF385C]" />}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-[#FF385C] truncate">
                    {prop?.address}
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        /* Active Chat Thread */
        activeConv && (
          <div className="rounded-[18px] bg-white border border-[#EEF2F6] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col min-h-[480px]">
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-100 bg-[#F8FAFC]">
              <Link
                to={`/property/${refProperty.id}`}
                className="text-[11px] font-semibold text-[#FF385C] hover:underline truncate"
              >
                View Property: {refProperty.address} &rarr;
              </Link>
            </div>

            <div className="flex-1 p-3.5 space-y-3 overflow-y-auto max-h-[380px]">
              {activeConv.messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={cn('flex flex-col', isUser ? 'items-end' : 'items-start')}
                  >
                    <div
                      className={cn(
                        'max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed',
                        isUser
                          ? 'bg-[#FF385C] text-white rounded-br-sm'
                          : 'bg-[#F8FAFC] text-slate-800 border border-slate-200/70 rounded-bl-sm'
                      )}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 p-3 border-t border-slate-100 bg-white"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a message..."
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#FF385C]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF385C] text-white hover:bg-[#093C75] transition-colors shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )
      )}
    </div>
  );
}
