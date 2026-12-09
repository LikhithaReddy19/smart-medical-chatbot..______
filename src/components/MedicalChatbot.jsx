import React, { useState, useEffect } from 'react';

const MedicalChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const medicalResponses = {
    headache: "For a headache, rest in a quiet, dark room, stay hydrated, and consider an over-the-counter pain reliever like ibuprofen. If severe, persistent, or with vision changes, seek medical attention.",
    fever: "For a fever, rest, stay hydrated, and monitor your temperature. If it exceeds 100.4°F (38°C) for over 24 hours or comes with severe symptoms, see a doctor.",
    cough: "For a cough, try honey in warm tea and use a humidifier. If it lasts over 3 weeks, produces blood, or affects breathing, consult a healthcare provider.",
    'sore throat': "For a sore throat, gargle warm salt water, use lozenges, and stay hydrated. If it persists, worsens, or includes difficulty swallowing, see a doctor.",
    stomachache: "For a stomachache, rest, sip clear fluids, and avoid solid food temporarily. If severe, persistent, or with vomiting, seek medical help.",
    nausea: "For nausea, sip ginger tea, eat bland foods like crackers, and avoid strong odors. If it persists or includes vomiting for over 24 hours, consult a doctor.",
    fatigue: "For fatigue, ensure 7-9 hours of sleep, eat balanced meals, and stay hydrated. If it lasts weeks or impacts daily life, see a healthcare provider.",
    dizziness: "For dizziness, sit or lie down, hydrate, and avoid sudden movements. If it persists, comes with chest pain, or causes falls, seek immediate help.",
    'chest pain': "For chest pain, rest immediately. If it’s severe, radiates to the arm/jaw, or includes shortness of breath, call emergency services—it could be serious.",
    'shortness of breath': "For shortness of breath, rest and breathe slowly. If sudden, severe, or with chest pain, seek emergency care immediately.",
    cut: "For a cut, clean with water, apply pressure to stop bleeding, and use an antiseptic. If deep, won’t stop bleeding, or shows infection signs, see a doctor.",
    burn: "For a minor burn, cool with running water for 10 minutes and cover loosely. If larger than 3 inches, blistered, or on the face, seek medical care.",
    sprain: "For a sprain, rest, ice, compress, and elevate (RICE). If you can’t bear weight or it swells excessively, consult a doctor.",
    bruise: "For a bruise, apply a cold pack and rest. If it’s unexplained, very painful, or with other symptoms, see a healthcare provider.",
    diabetes: "For diabetes questions, monitor blood sugar, follow your diet, and take prescribed meds. Contact your doctor for persistent high/low readings.",
    'high blood pressure': "For high blood pressure, reduce salt, exercise, and take prescribed meds. If readings are consistently above 140/90, consult your doctor.",
    asthma: "For asthma, use your inhaler as prescribed and avoid triggers. If breathing doesn’t improve or worsens, seek emergency care.",
    allergy: "For allergies, avoid triggers and use antihistamines. If you have swelling, breathing issues, or anaphylaxis, seek immediate help.",
    cold: "For a cold, rest, hydrate, and use over-the-counter remedies. If symptoms last over 10 days or worsen, see a doctor.",
    flu: "For the flu, rest, hydrate, and consider antiviral meds if early. If breathing is hard or fever persists, seek medical attention.",
    'ear infection': "For an ear infection, keep the ear dry and use pain relievers. If pain is severe or lasts over 48 hours, consult a doctor.",
    'urinary tract infection': "For a UTI, drink water and see a doctor for antibiotics if burning/pain persists or you see blood in urine.",
    anxiety: "For anxiety, try deep breathing, relaxation techniques, or a calm environment. If overwhelming or persistent, talk to a professional.",
    depression: "For depression, reach out to someone, maintain routine, and consider professional help if feelings persist or worsen.",
    stress: "For stress, try exercise, meditation, or breaks. If it affects sleep or daily life for weeks, seek support.",
    rash: "For a rash, keep it clean and dry, and avoid scratching. If it spreads, blisters, or comes with fever, see a doctor.",
    backache: "For back pain, rest, use heat/ice, and stretch gently. If it’s severe, radiates, or lasts over a week, consult a provider.",
    insomnia: "For insomnia, maintain a sleep schedule, avoid screens before bed, and relax. If it persists over weeks, see a doctor.",
    constipation: "For constipation, increase fiber, water, and exercise. If it lasts over a week or is painful, seek medical advice.",
    diarrhea: "For diarrhea, hydrate with electrolyte drinks and eat bland foods. If it lasts over 2 days or has blood, see a doctor.",

    // New Additions
    'joint pain': "For joint pain, rest the area, apply ice or heat, and try over-the-counter pain relief. If it’s swollen, stiff, or lasts over a week, see a doctor.",
    'muscle cramp': "For a muscle cramp, stretch gently, hydrate, and massage the area. If frequent or debilitating, consult a healthcare provider.",
    'toothache': "For a toothache, rinse with warm salt water, use pain relievers, and avoid hot/cold foods. See a dentist if severe or persistent.",
    'eye irritation': "For eye irritation, rinse with clean water and avoid rubbing. If it’s red, painful, or vision changes occur, seek medical help.",
    'sinus congestion': "For sinus congestion, use a saline spray, steam inhalation, and stay hydrated. If it lasts over 10 days or with fever, see a doctor.",
    migraine: "For a migraine, rest in a dark, quiet room, hydrate, and use pain relief. If frequent, with aura, or severe, consult a neurologist.",
    'heartburn': "For heartburn, avoid spicy/fatty foods, eat smaller meals, and try antacids. If frequent or with chest pain, see a doctor.",
    'acid reflux': "For acid reflux, elevate your head while sleeping, avoid trigger foods, and use antacids. If persistent or painful, consult a provider.",
    'skin itching': "For skin itching, apply a cool compress and moisturize. If it spreads, persists, or includes a rash, see a doctor.",
    'nosebleed': "For a nosebleed, pinch your nose, lean forward, and apply a cold pack. If it lasts over 20 minutes or recurs, seek medical attention.",
    'swollen feet': "For swollen feet, elevate them, reduce salt, and rest. If painful, sudden, or with shortness of breath, see a doctor.",
    'low blood sugar': "For low blood sugar, eat a quick sugar source like juice or candy, then a snack. If it drops often or you feel faint, consult a doctor.",
    dehydration: "For dehydration, sip water or electrolyte drinks slowly. If severe (dry mouth, dizziness), seek medical care immediately.",
    'food poisoning': "For food poisoning, hydrate and rest. If vomiting/diarrhea lasts over a day or with fever, see a doctor.",
    'menstrual cramps': "For menstrual cramps, use a heating pad, take ibuprofen, and rest. If severe or irregular, consult a gynecologist.",
    'heat exhaustion': "For heat exhaustion, move to a cool place, hydrate, and rest. If symptoms worsen (confusion, fainting), seek emergency care.",
    'sunburn': "For sunburn, cool the skin with water, apply aloe, and stay hydrated. If blistered or with fever, see a doctor.",
    'insect bite': "For an insect bite, clean it, apply a cold pack, and use hydrocortisone. If swelling spreads or breathing issues occur, seek help.",
    'motion sickness': "For motion sickness, focus on the horizon, avoid heavy meals, and try ginger. If severe or persistent, consult a doctor.",
    'dry skin': "For dry skin, moisturize often and avoid hot showers. If it cracks, bleeds, or persists, see a dermatologist.",
    'neck pain': "For neck pain, stretch gently, use heat, and maintain good posture. If stiff or with numbness, consult a provider.",
    'leg cramps': "For leg cramps, stretch, hydrate, and massage. If frequent or with swelling, see a doctor.",
    'bad breath': "For bad breath, brush, floss, and hydrate. If chronic or with gum pain, see a dentist.",
    'hair loss': "For hair loss, check diet and stress levels. If sudden, patchy, or excessive, consult a dermatologist.",
    'palpitations': "For palpitations, rest and reduce caffeine. If rapid, irregular, or with chest pain, seek immediate care.",
    'indigestion': "For indigestion, eat slowly, avoid fatty foods, and try antacids. If persistent or with weight loss, see a doctor.",
    'blurred vision': "For blurred vision, rest your eyes and hydrate. If sudden, persistent, or with pain, seek emergency care.",
    'hearing loss': "For hearing loss, avoid loud noises and check for wax buildup. If sudden or with ringing, see a doctor.",
    'swollen glands': "For swollen glands, rest and monitor. If painful, persistent, or with fever, consult a provider.",
    'kidney pain': "For kidney pain, hydrate and rest. If severe, with fever, or blood in urine, seek medical attention.",
    'liver concerns': "For liver concerns, avoid alcohol and fatty foods. If jaundice, pain, or fatigue occur, see a doctor.",
    'thyroid issues': "For thyroid issues, monitor symptoms like fatigue or weight changes. Consult a doctor for blood tests if persistent.",
    'panic attack': "For a panic attack, breathe deeply and focus on a calm object. If frequent or debilitating, seek professional help.",
    'vertigo': "For vertigo, sit still and avoid sudden moves. If it persists or with hearing loss, see a doctor.",
    'tinnitus': "For tinnitus, reduce noise exposure and relax. If constant or with hearing loss, consult a specialist.",
    'weight gain': "For weight gain, review diet and exercise. If sudden or with swelling, see a doctor.",
    'weight loss': "For weight loss, ensure balanced nutrition. If unexplained or rapid, consult a healthcare provider.",
    'fainting': "For fainting, lie down and elevate legs. If frequent or with chest pain, seek emergency care.",
    'blood in stool': "For blood in stool, monitor and hydrate. If persistent, bright red, or with pain, see a doctor urgently.",
    'blood in urine': "For blood in urine, drink water and rest. If painful or ongoing, seek medical attention immediately.",
    'night sweats': "For night sweats, keep cool and hydrate. If frequent or with weight loss, consult a doctor.",
    "breast cancer": "Perform regular self-exams and attend screenings. If you notice changes, consult a doctor.",
    "prostate cancer": "Get routine check-ups, especially if you have a family history. If experiencing frequent urination or pain, see a doctor.",
    "skin cancer": "For skin cancer, use sunscreen, wear protective clothing, and avoid prolonged sun exposure. Regularly check for new or changing moles. If a mole changes in shape, color, or size, or if a sore doesn’t heal, consult a dermatologist.",
    "lung cancer": "Reduce the risk of lung cancer by avoiding smoking and exposure to secondhand smoke. Protect yourself from harmful chemicals, air pollution, and occupational hazards. Maintain a healthy lifestyle with regular exercise and a balanced diet. If you experience a persistent cough, chest pain, hoarseness, shortness of breath, or coughing up blood, consult a doctor for early diagnosis and treatment.",
    "blood cancer": "Blood cancer affects the production and function of blood cells. Risk factors include exposure to radiation, certain chemicals, and a weakened immune system. Be aware of symptoms like unexplained fatigue, frequent infections, fever, swollen lymph nodes, unintentional weight loss, or easy bruising and bleeding. Early detection through regular medical check-ups can improve treatment outcomes. If you notice persistent symptoms, consult a doctor for further evaluation.",
    "default": "I don't have specific advice for that. Could you describe it more? Note: I'm not a doctor—just offering general info. For serious issues, see a healthcare provider."
};

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase().trim();
    const keywords = Object.keys(medicalResponses);

    for (let keyword of keywords) {
      if (input.includes(keyword)) {
        return medicalResponses[keyword];
      }
    }

    if (input.includes('what should i do')) {
      return "Please tell me what symptoms you're experiencing so I can offer some general advice.";
    } else if (input.includes('emergency')) {
      return "If you think it’s an emergency (severe pain, breathing trouble, heavy bleeding), call your local emergency services immediately.";
    } else if (input.includes('hello') || input.includes('hi')) {
      return "Hi there! How can I assist you with your health today?";
    }

    return medicalResponses.default;
  };

  const handleSend = () => {
    if (input.trim() === '') return;

    const userMessage = { 
      text: input, 
      sender: 'user', 
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMessage]);
    
    setTimeout(() => {
      const botResponse = { 
        text: getBotResponse(input), 
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
    
    setInput('');
  };

  useEffect(() => {
    const chatBody = document.querySelector('.chat-body');
    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }, [messages]);

  return (
    <div 
      className="container-fluid d-flex justify-content-center align-items-center"
    >
      <div 
        className="chat-container shadow-lg position-relative"
        style={{
          width: '100%',
          maxWidth: '900px',
          height: '600px',
          maxHeight: '800px',
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 245, 255, 0.85))',
          borderRadius: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
          overflow: 'hidden',
          animation: 'floatIn 0.8s ease-out'
        }}
      >
        {/* Header */}
        <div 
          className="chat-header p-2 text-center"
          style={{
            background: 'linear-gradient(90deg, #6c5ce7, #00cec9)',
            color: '#fff',
            borderRadius: '30px 30px 0 0',
            position: 'relative',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
          }}
        >
          <h2 
            className="fw-bold mb-0"
            style={{
              fontSize: '1.8rem',
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
              letterSpacing: '1px'
            }}
          >
            MediHub Chatbot
          </h2>
          <p 
            className="mt-2"
            style={{
              fontSize: '1rem',
              opacity: 0.9,
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.2)'
            }}
          >
            Your Health Companion
          </p>
          <div 
            className="pulse-effect"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(108, 92, 231, 0.2), transparent)',
              borderRadius: '50%',
              animation: 'pulse 4s infinite'
            }}
          />
        </div>

        {/* Chat Body */}
        <div 
          className="chat-body p-4 overflow-y-auto"
          style={{
            height: 'calc(100% - 180px)',
            background: 'rgba(245, 246, 250, 0.9)',
            position: 'relative'
          }}
        >
          {messages.length === 0 && (
            <div 
              className="welcome-message text-center p-4 rounded"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(230, 235, 255, 0.7))',
                border: '1px solid rgba(108, 92, 231, 0.2)',
                boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
                animation: 'fadeIn 1s ease-in'
              }}
            >
              <p style={{ fontSize: '1.2rem', color: '#2d3436' }}>
                Hi! I’m your AI health assistant. Ask me anything about your health!
              </p>
              <small style={{ color: '#e84393', fontSize: '0.9rem' }}>
                *Not a substitute for professional medical advice
              </small>
            </div>
          )}
          {messages.map((message, index) => (
            <div 
              key={index}
              className={`d-flex mb-3 ${message.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
            >
              <div 
                className="message-bubble p-3 rounded"
                style={{
                  maxWidth: '80%',
                  background: message.sender === 'user'
                    ? 'linear-gradient(45deg, #6c5ce7, #a29bfe)'
                    : 'linear-gradient(45deg, #ffffff, #e6ebff)',
                  color: message.sender === 'user' ? '#fff' : '#2d3436',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
                  animation: 'slideIn 0.3s ease-in-out',
                  transition: 'transform 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <p style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{message.text}</p>
                <small style={{ opacity: 0.8 }}>{message.timestamp}</small>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div 
          className="chat-footer p-3 d-flex align-items-center"
          style={{
            background: 'rgba(245, 246, 250, 0.95)',
            borderTop: '1px solid rgba(108, 92, 231, 0.1)',
            borderRadius: '0 0 30px 30px'
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your symptoms..."
            className="form-control me-3"
            style={{
              borderRadius: '25px',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.9)',
              padding: '0.75rem 1.5rem',
              boxShadow: '0 3px 10px rgba(108, 92, 231, 0.1)',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => e.target.style.boxShadow = '0 5px 20px rgba(108, 92, 231, 0.3)'}
            onBlur={(e) => e.target.style.boxShadow = '0 3px 10px rgba(108, 92, 231, 0.1)'}
          />
          <button 
            onClick={handleSend}
            className="btn send-btn"
            style={{
              background: 'linear-gradient(45deg, #6c5ce7, #00cec9)',
              color: '#fff',
              border: 'none',
              borderRadius: '25px',
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              boxShadow: '0 5px 15px rgba(108, 92, 231, 0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 8px 25px rgba(108, 92, 231, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 5px 15px rgba(108, 92, 231, 0.4)';
            }}
          >
            Send
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes floatIn {
          0% { opacity: 0; transform: translateY(50px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes slideIn {
          0% { opacity: 0; transform: translateX(${messages.sender === 'user' ? '20px' : '-20px'}); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.2; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default MedicalChatbot;6