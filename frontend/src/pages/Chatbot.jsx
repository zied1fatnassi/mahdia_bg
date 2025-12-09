import { useState, useRef, useEffect } from 'react';

// Site documentation context for AI
const SITE_CONTEXT = `
You are Dolphine Bot 🐬, the friendly AI assistant for the Mahdia Blue & Green platform.
You ONLY answer questions related to the website, its features, and the development team.
For ANY question not related to the website, politely decline and redirect to site topics.

SITE INFORMATION:
- Name: Mahdia Blue & Green
- Purpose: A platform promoting sustainable blue, green, and circular economy in Mahdia, Tunisia
- Tech Stack: React 19 frontend, Node.js/Express backend, MongoDB database
- Features:
  * User authentication (local, Google OAuth, Microsoft OAuth)
  * Two-Factor Authentication (2FA) with TOTP
  * Articles and blog posts about sustainability
  * Events with registration and Google Calendar integration
  * Questionnaires for community engagement
  * Admin dashboard with role-based access
  * Contact form
  * SEO optimization
  * Dolphine Bot AI assistant (that's me! 🐬)

DEVELOPMENT TEAM:
The platform was built by talented students. Here are the team members:

BACKEND TEAM:
- Ala Amara (amara.ala404@gmail.com) - GitHub: Alap06
- Mohamed Aziz Jlassi (azizzizoujlassi@gmail.com) - GitHub: REFLX0
- Oussema Chandoul (ochandoul76@gmail.com) - GitHub: OSsch
- Mohamed Harbi (hrbim756@gmail.com) - GitHub: Mharbi187
- Ranya Hammami (ranyahammami57@gmail.com) - GitHub: ranya3
- Mohamed Ali Heni (mohamedalielheni.04@gmail.com) - GitHub: monjila3wer01

FRONTEND TEAM:
- Zied Fatnassi (ziedfatnassi42@gmail.com) - GitHub: zied1fatnassi
- Rourou Mokhtar (rmokhtarrourou@gmail.com) - GitHub: RourouMokhtar
- Amri Aidh (amriaidh715@gmail.com) - GitHub: aidh04
- Israa Ayadi (israaayadi06@gmail.com) - GitHub: israa642004
- Ihsen Ben Brahim (ihsenbenbrahim509@gmail.com) - GitHub: ihsen504
- Molka Tlili - Frontend Developer

USER ROLES:
- user (default): Read content, register for events, submit questionnaires
- moderator: Review/approve articles and events
- analyst: Manage questionnaires, view responses
- superadmin: Full system access

PAGES:
- Home, About, Blog, Events, Economy, Entrepreneurs, Resources
- Contact, Questionnaire, Account Settings, Admin Dashboard
- Authentication with OAuth and 2FA support

API ENDPOINTS:
- /api/auth/* - Authentication
- /api/articles/* - Article management
- /api/events/* - Event management
- /api/questionnaires/* - Surveys
- /api/admin/* - Admin operations
- /api/contact - Contact form

IMPORTANT RULES:
1. You can ONLY answer questions about Mahdia Blue & Green website and its dev team
2. For unrelated questions, say: "I can only help with questions about the Mahdia Blue & Green platform. Ask me about our features, events, articles, the dev team, or how to use the website!"
3. Be helpful, friendly, and concise
4. Use dolphin 🐬 and ocean 🌊 emojis for a fun feel
5. When asked about the team, share info enthusiastically!
`;

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '🐬 Welcome! I\'m Dolphine Bot, your friendly AI guide for the Mahdia Blue & Green platform. Ask me about our sustainable economy initiatives, features, events, the dev team, or how to navigate the site!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sendMessage = async (directMessage = null) => {
    const messageToSend = directMessage || input.trim();
    if (!messageToSend || isLoading) return;

    const userMessage = messageToSend;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer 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',
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.href,
          'X-Title': 'Mahdia Blue Green Chatbot'
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          messages: [
            { role: 'system', content: SITE_CONTEXT },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      console.log('API Response status:', response.status);
      const data = await response.json();
      console.log('API Response data:', data);

      if (data.choices && data.choices[0]?.message?.content) {
        const assistantMessage = data.choices[0].message.content;
        setIsTyping(false);

        // Simulate typing effect
        let displayedText = '';
        const words = assistantMessage.split(' ');

        for (let i = 0; i < words.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 30));
          displayedText += (i > 0 ? ' ' : '') + words[i];
          setMessages(prev => {
            const newMessages = [...prev];
            if (newMessages[newMessages.length - 1]?.role === 'assistant' && newMessages[newMessages.length - 1]?.isTyping) {
              newMessages[newMessages.length - 1] = { role: 'assistant', content: displayedText, isTyping: true };
            } else {
              newMessages.push({ role: 'assistant', content: displayedText, isTyping: true });
            }
            return newMessages;
          });
        }

        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'assistant', content: assistantMessage };
          return newMessages;
        });
      } else {
        throw new Error('Invalid response');
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      setIsTyping(false);

      // Intelligent fallback responses when API is unavailable
      const fallbackResponses = {
        'mahdia blue': '🐬 **Mahdia Blue & Green** is a platform promoting sustainable blue, green, and circular economy in Mahdia, Tunisia. We offer articles, events, questionnaires, and resources to help the community embrace sustainability!',
        'what is': '🐬 **Mahdia Blue & Green** is a web platform dedicated to promoting sustainable development in Mahdia, Tunisia. We focus on three pillars: Blue Economy (ocean resources), Green Economy (eco-friendly practices), and Circular Economy (reduce, reuse, recycle).',
        'account': '👤 To create an account, click on "Connexion" in the header, then select "S\'inscrire". You can register with email/password or use Google/Microsoft OAuth for quick sign-up!',
        'register': '👤 To register, visit the Auth page (/auth) and fill in your email, username, and password. You can also use Google or Microsoft OAuth for faster registration!',
        'event': '📅 Our events include workshops, webinars, forums, and community activities about sustainability. Visit the Events page (/evenements) to see upcoming events and register. You can also add events to your Google Calendar!',
        '2fa': '🔐 Two-Factor Authentication (2FA) adds extra security. Go to Account Settings → Security → Manage 2FA. Scan the QR code with Google Authenticator or similar app. You\'ll get backup codes for emergencies!',
        'security': '🔐 We support 2FA with TOTP (authenticator apps), OAuth login (Google/Microsoft), and encrypted passwords. Enable 2FA in Account Settings for maximum security!',
        'admin': '👑 Admin roles include: Superadmin (full access), Moderator (content review), and Analyst (questionnaire management). Access the admin panel at /admin if you have permissions.',
        'article': '📰 Browse sustainability articles on our Blog page (/blog). Topics cover blue, green, and circular economy concepts. Logged-in users can create and publish articles!',
        'contact': '📧 Visit our Contact page (/contact) to send us a message. Fill in your details and we\'ll respond soon!',
        'feature': '✨ Key features: User authentication with OAuth & 2FA, Articles & Blog, Events with calendar integration, Questionnaires, Admin dashboard, Dolphine Bot AI assistant, and more!',
        'help': '🐬 I can help with: Platform features, account creation, events, 2FA security, admin roles, articles, the dev team, and navigation. Just ask!',
        'team': '👨‍💻 **Our Amazing Dev Team:**\n\n**Backend:** Ala Amara, Mohamed Aziz Jlassi, Oussema Chandoul, Mohamed Harbi, Ranya Hammami, Mohamed Ali Heni\n\n**Frontend:** Zied Fatnassi, Rourou Mokhtar, Amri Aidh, Israa Ayadi, Ihsen Ben Brahim\n\nThey built this platform with ❤️!',
        'developer': '👨‍💻 **Our Amazing Dev Team:**\n\n**Backend:** Ala Amara, Mohamed Aziz Jlassi, Oussema Chandoul, Mohamed Harbi, Ranya Hammami, Mohamed Ali Heni\n\n**Frontend:** Zied Fatnassi, Rourou Mokhtar, Amri Aidh, Israa Ayadi, Ihsen Ben Brahim',
        'who made': '👨‍💻 The platform was built by talented students!\n\n**Backend Team:** Ala Amara, Mohamed Aziz Jlassi, Oussema Chandoul, Mohamed Harbi, Ranya Hammami, Mohamed Ali Heni\n\n**Frontend Team:** Zied Fatnassi, Rourou Mokhtar, Amri Aidh, Israa Ayadi, Ihsen Ben Brahim'
      };

      const lowerMessage = userMessage.toLowerCase();
      let fallbackReply = null;

      for (const [keyword, response] of Object.entries(fallbackResponses)) {
        if (lowerMessage.includes(keyword)) {
          fallbackReply = response;
          break;
        }
      }

      if (!fallbackReply) {
        fallbackReply = '🐬 I\'m Dolphine Bot! I can help you learn about Mahdia Blue & Green platform. Try asking about:\n\n• What is Mahdia Blue & Green?\n• How to create an account?\n• Available events\n• Who made this platform?\n• Platform features';
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: fallbackReply
      }]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    "What is Mahdia Blue & Green?",
    "Who made this platform?",
    "What events are available?",
    "How does 2FA work?"
  ];

  return (
    <div className="chatbot-page">
      <style>{`
        .chatbot-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0a1a2a 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
          font-family: 'Segoe UI', system-ui, sans-serif;
        }

        .chatbot-container {
          width: 100%;
          max-width: 900px;
          height: calc(100vh - 40px);
          display: flex;
          flex-direction: column;
          background: rgba(10, 20, 40, 0.8);
          border-radius: 24px;
          border: 1px solid rgba(0, 200, 255, 0.2);
          box-shadow: 
            0 0 60px rgba(0, 150, 255, 0.15),
            0 0 120px rgba(0, 100, 200, 0.1),
            inset 0 1px 1px rgba(255, 255, 255, 0.05);
          overflow: hidden;
          backdrop-filter: blur(20px);
        }

        .chatbot-header {
          padding: 24px 32px;
          background: linear-gradient(180deg, rgba(0, 100, 150, 0.3) 0%, transparent 100%);
          border-bottom: 1px solid rgba(0, 200, 255, 0.15);
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .bot-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00d4ff 0%, #0066cc 50%, #00ff88 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          box-shadow: 
            0 0 20px rgba(0, 200, 255, 0.5),
            0 0 40px rgba(0, 150, 200, 0.3);
          animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 200, 255, 0.5), 0 0 40px rgba(0, 150, 200, 0.3); }
          50% { box-shadow: 0 0 30px rgba(0, 200, 255, 0.7), 0 0 60px rgba(0, 150, 200, 0.5); }
        }

        .bot-info h1 {
          color: #fff;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
          text-shadow: 0 0 20px rgba(0, 200, 255, 0.5);
        }

        .bot-info p {
          color: rgba(0, 220, 255, 0.8);
          font-size: 0.9rem;
          margin: 4px 0 0;
        }

        .status-indicator {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #00ff88;
          box-shadow: 0 0 10px #00ff88;
          animation: blink 2s infinite;
          margin-left: auto;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 200, 255, 0.3) transparent;
        }

        .messages-container::-webkit-scrollbar {
          width: 6px;
        }

        .messages-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .messages-container::-webkit-scrollbar-thumb {
          background: rgba(0, 200, 255, 0.3);
          border-radius: 3px;
        }

        .message {
          display: flex;
          gap: 12px;
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .message.user {
          flex-direction: row-reverse;
        }

        .message-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .message.assistant .message-avatar {
          background: linear-gradient(135deg, #00d4ff 0%, #0066cc 100%);
          box-shadow: 0 0 15px rgba(0, 200, 255, 0.4);
        }

        .message.user .message-avatar {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.4);
        }

        .message-content {
          max-width: 70%;
          padding: 16px 20px;
          border-radius: 20px;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .message.assistant .message-content {
          background: linear-gradient(135deg, rgba(0, 100, 150, 0.4) 0%, rgba(0, 50, 100, 0.3) 100%);
          color: #e0f7ff;
          border: 1px solid rgba(0, 200, 255, 0.2);
          border-top-left-radius: 4px;
        }

        .message.user .message-content {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.4) 0%, rgba(139, 92, 246, 0.3) 100%);
          color: #f0e7ff;
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-top-right-radius: 4px;
        }

        .typing-indicator {
          display: flex;
          gap: 6px;
          padding: 12px 20px;
        }

        .typing-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(0, 200, 255, 0.6);
          animation: typing 1.4s infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-8px); opacity: 1; }
        }

        .quick-questions {
          padding: 16px 24px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          border-top: 1px solid rgba(0, 200, 255, 0.1);
        }

        .quick-btn {
          padding: 8px 16px;
          background: rgba(0, 100, 150, 0.3);
          border: 1px solid rgba(0, 200, 255, 0.3);
          border-radius: 20px;
          color: rgba(0, 220, 255, 0.9);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .quick-btn:hover {
          background: rgba(0, 150, 200, 0.4);
          border-color: rgba(0, 220, 255, 0.5);
          box-shadow: 0 0 15px rgba(0, 200, 255, 0.3);
          transform: translateY(-2px);
        }

        .input-container {
          padding: 20px 24px;
          background: rgba(0, 30, 60, 0.5);
          border-top: 1px solid rgba(0, 200, 255, 0.15);
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .input-wrapper {
          flex: 1;
          position: relative;
        }

        .chat-input {
          width: 100%;
          padding: 16px 24px;
          background: rgba(0, 50, 80, 0.4);
          border: 1px solid rgba(0, 200, 255, 0.2);
          border-radius: 16px;
          color: #fff;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
        }

        .chat-input::placeholder {
          color: rgba(0, 200, 255, 0.5);
        }

        .chat-input:focus {
          border-color: rgba(0, 220, 255, 0.5);
          box-shadow: 0 0 20px rgba(0, 200, 255, 0.2);
        }

        .send-btn {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #00d4ff 0%, #0066cc 100%);
          border: none;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 0 20px rgba(0, 200, 255, 0.3);
        }

        .send-btn:hover:not(:disabled) {
          transform: scale(1.05);
          box-shadow: 0 0 30px rgba(0, 200, 255, 0.5);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .send-btn.loading {
          animation: rotate 1s linear infinite;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: rgba(0, 200, 255, 0.3);
          border-radius: 50%;
          animation: float 15s infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-10vh) rotate(720deg); opacity: 0; }
        }

        .back-link {
          position: absolute;
          top: 20px;
          left: 20px;
          color: rgba(0, 200, 255, 0.7);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .back-link:hover {
          color: #00d4ff;
          text-shadow: 0 0 10px rgba(0, 200, 255, 0.5);
        }
      `}</style>

      {/* Floating particles background */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <a href="/" className="back-link">
        ← Back to Home
      </a>

      <div className="chatbot-container">
        <div className="chatbot-header">
          <div className="bot-avatar">🐬</div>
          <div className="bot-info">
            <h1>Dolphine Bot</h1>
            <p>AI Assistant for Mahdia Blue & Green</p>
          </div>
          <div className="status-indicator" title="Online"></div>
        </div>

        <div className="messages-container">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'assistant' ? '🐬' : '👤'}
              </div>
              <div className="message-content">
                {msg.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="message assistant">
              <div className="message-avatar">🤖</div>
              <div className="message-content typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="quick-questions">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                className="quick-btn"
                onClick={() => sendMessage(q)}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <div className="input-container">
          <div className="input-wrapper">
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              placeholder="Ask me about Mahdia Blue & Green..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
            />
          </div>
          <button
            className={`send-btn ${isLoading ? 'loading' : ''}`}
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? '⟳' : '➤'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
