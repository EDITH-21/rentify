// Rent Modal + Chat Functions - GLOBAL
let currentRentItem = null;
let currentChat = null;

// Rent Modal
function openRentModal(itemId, itemName, price) {
    console.log('Rent clicked:', itemId, itemName, price);
    currentRentItem = { id: itemId, name: itemName, price: price };
    const modal = document.getElementById('rentModal');
    if (modal) {
        modal.classList.add('show');
        document.getElementById('rentItemName').textContent = itemName;
        document.getElementById('rentDays').value = 1;
        calculateTotal();
    }
}

function closeRentModal() {
    document.getElementById('rentModal')?.classList.remove('show');
}

function calculateTotal() {
    if (currentRentItem) {
        const days = parseInt(document.getElementById('rentDays').value) || 1;
        document.getElementById('rentTotal').textContent = (days * currentRentItem.price).toFixed(2);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('rentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (currentRentItem) {
            const days = parseInt(document.getElementById('rentDays').value);
            alert(`✅ RENTAL BOOKED COD!\nItem: ${currentRentItem.name}\nDays: ${days}\nTotal: ₹${(days * currentRentItem.price).toFixed(2)}`);
            closeRentModal();
        }
    });
});

// DIRECT RENTER-OWNER CHAT
window.openChat = function(ownerEmail, itemName) {
    currentChat = { ownerEmail, itemName, renterEmail: localStorage.getItem('email') || 'renter@test.com' };
    showSection('messages');
    loadCurrentChat();
};

function loadCurrentChat() {
    if (!currentChat) return;
    
    const messagesList = document.getElementById('messagesList');
    const chatId = `${currentChat.renterEmail}_${currentChat.ownerEmail}`;
    
    messagesList.innerHTML = `
        <div id="chatContainer" style="background:white;border-radius:1rem;padding:1.5rem;box-shadow:0 4px 12px rgba(0,0,0,0.1);">
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid #e2e8f0;">
                <div style="width:40px;height:40px;background:linear-gradient(135deg,#6366f1,#8b5cf6);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;">${currentChat.ownerEmail.charAt(0).toUpperCase()}</div>
                <div><div style="font-weight:600;color:#1e293b;">${currentChat.itemName}</div><div style="font-size:0.85rem;color:#64748b;">${currentChat.ownerEmail}</div></div>
            </div>
            <div id="chatMessages" style="height:300px;overflow-y:auto;margin-bottom:1rem;padding:1rem;background:#f8fafc;border-radius:0.75rem;"></div>
            <div style="display:flex;gap:0.5rem;">
                <input id="chatInput" type="text" placeholder="Type message..." style="flex:1;padding:0.75rem;border:2px solid #e2e8f0;border-radius:0.5rem;">
                <button onclick="sendChatMessage()" style="padding:0.75rem 1.5rem;background:linear-gradient(135deg,#10b981,#059669);color:white;border:none;border-radius:0.5rem;font-weight:600;cursor:pointer;">Send</button>
            </div>
        </div>
    `;
    
    // Load messages
    const messages = JSON.parse(localStorage.getItem(`chat_${chatId}`) || '[]');
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = messages.map(msg => `
        <div style="margin-bottom:1rem;padding:0.75rem;border-radius:0.75rem;${msg.from === currentChat.renterEmail ? 'background:#dbeafe;margin-left:auto;max-width:70%;text-align:right;' : 'background:#f1f5f9;'}">
            <div style="font-size:0.8rem;color:#64748b;margin-bottom:0.25rem;">${msg.from === currentChat.renterEmail ? 'You' : currentChat.ownerEmail.split('@')[0]}</div>
            <div>${msg.text}</div>
            <div style="font-size:0.75rem;color:#94a3b8;margin-top:0.25rem;">${new Date(msg.time).toLocaleTimeString()}</div>
        </div>
    `).join('');
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    document.getElementById('chatInput').addEventListener('keypress', e => e.key === 'Enter' && sendChatMessage());
}

function sendChatMessage() {
    if (!currentChat) return;
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;
    
    const chatId = `${currentChat.renterEmail}_${currentChat.ownerEmail}`;
    const messages = JSON.parse(localStorage.getItem(`chat_${chatId}`) || '[]');
    
    messages.push({ from: currentChat.renterEmail, text, time: Date.now() });
    localStorage.setItem(`chat_${chatId}`, JSON.stringify(messages));
    input.value = '';
    
    loadCurrentChat();
    
    // Simulate reply
    setTimeout(() => {
        messages.push({ from: currentChat.ownerEmail, text: 'Got your message! Item ready. COD pickup?', time: Date.now() });
        localStorage.setItem(`chat_${chatId}`, JSON.stringify(messages));
        loadCurrentChat();
    }, 1500);
}

// Global functions
window.addRentFunctionsToGlobal = function() {
    window.openRentModal = openRentModal;
    window.closeRentModal = closeRentModal;
    window.calculateTotal = calculateTotal;
    window.openChat = openChat;
    window.sendChatMessage = sendChatMessage;
    window.loadCurrentChat = loadCurrentChat;
    console.log('✅ Rent + Direct Chat ready!');
};

// Auto init
addRentFunctionsToGlobal();

