// Chatbot functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotBtn = document.querySelector('.chatbot-btn');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const closeChat = document.querySelector('.close-chat');
    const chatInput = document.querySelector('.chatbot-input input');
    const chatSendBtn = document.querySelector('.chatbot-input button');
    const chatMessages = document.querySelector('.chatbot-messages');
    
    // Toggle chat window
    chatbotBtn.addEventListener('click', function() {
        chatbotWindow.style.display = 'flex';
    });
    
    closeChat.addEventListener('click', function() {
        chatbotWindow.style.display = 'none';
    });
    
    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Bot response after a short delay
            setTimeout(() => {
                botResponse(message);
            }, 1000);
        }
    }
    
    // Send message on button click
    chatSendBtn.addEventListener('click', sendMessage);
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.textContent = text;
        
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Bot responses
    function botResponse(userMessage) {
        userMessage = userMessage.toLowerCase();
        let response = "";
        
        if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey')) {
            response = "Hello there! How can I help you today?";
        } else if (userMessage.includes('course') || userMessage.includes('learn')) {
            response = "We have several courses available. The Facebook Blueprint Master is R500, Academy Six is R1800, and Little Learners is R250. Which one interests you?";
        } else if (userMessage.includes('facebook') || userMessage.includes('blueprint')) {
            response = "The Facebook Blueprint Master course teaches you how to effectively market on Facebook. It's perfect for small business owners. Would you like to enroll?";
        } else if (userMessage.includes('academy') || userMessage.includes('six')) {
            response = "Academy Six is our comprehensive business course covering six key areas of entrepreneurship. It's designed specifically for women looking to start or grow a business.";
        } else if (userMessage.includes('little') || userMessage.includes('learners')) {
            response = "Little Learners is our most affordable course at R250. It shows you how to create and sell educational content for children. Great for moms who want to work from home!";
        } else if (userMessage.includes('price') || userMessage.includes('cost') || userMessage.includes('how much')) {
            response = "Our courses range from R250 to R1800, making them affordable for everyone. We also add new courses every 2 weeks based on what our community wants!";
        } else if (userMessage.includes('pay') || userMessage.includes('purchase') || userMessage.includes('buy')) {
            response = "You can purchase any course directly through our secure website. Just click the 'Enroll Now' button on the course you want!";
        } else {
            response = "I'm here to help you find the perfect course for your goals. You can ask me about course details, pricing, or how to get started!";
        }
        
        addMessage(response, 'bot');
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
});
