// Rent Modal Functions - Make Rent Now WORK!
let currentRentItem = null;

function openRentModal(itemId, itemName, price) {
    console.log('Rent clicked:', itemId, itemName, price);
    const modal = document.getElementById('rentModal');
    if (modal) {
        modal.style.display = 'flex';
        currentRentItem = { id: itemId, name: itemName, price: price };
        document.getElementById('rentItemName').textContent = itemName;
        document.getElementById('rentDays').value = 1;
        calculateTotal();
    } else {
        console.error('Rent modal not found!');
    }
}

function closeRentModal() {
    const modal = document.getElementById('rentModal');
    if (modal) modal.style.display = 'none';
}

function calculateTotal() {
    if (currentRentItem) {
        const days = parseInt(document.getElementById('rentDays').value) || 1;
        document.getElementById('rentTotal').textContent = (days * currentRentItem.price).toFixed(2);
    }
}

// Form submit - COD Confirmation
function submitRentForm() {
    if (!currentRentItem) return;
    
    const days = parseInt(document.getElementById('rentDays').value) || 1;
    const pickupDate = document.getElementById('pickupDate').value;
    
    const total = days * currentRentItem.price;

    const renterEmail = localStorage.getItem('email') || 'renter@example.com';
    
    // Notify owner + renter chat
    alert(`
✅ RENTAL BOOKED - CASH ON DELIVERY!

📦 Item: ${currentRentItem.name}
📅 Pickup: ${pickupDate}
⏱️ Days: ${days}
💰 TOTAL: ₹${total.toFixed(2)}

✅ Owner notified!
💬 Chat with owner started!

Booking ID: #${Date.now()}
    `);
    
    // Owner notification (simulated)
    console.log(`📧 Notification sent to owner of "${currentRentItem.name}" from ${renterEmail}`);

    closeRentModal();
}

// Attach events


window.openChat = function(ownerEmail, itemName) {
    const renterEmail = localStorage.getItem('email') || 'renter@example.com';
    alert(`💬 CHAT STARTED with ${ownerEmail}\n\nAbout: ${itemName}\n\n📱 Chat opens... (Coming soon)\n\nConsole: Chat initiated!`);
    console.log(`💬 Chat: ${renterEmail} → ${ownerEmail} about "${itemName}"`);
};

window.addRentFunctionsToGlobal = function() {
    window.openRentModal = openRentModal;
    window.closeRentModal = closeRentModal;
    window.calculateTotal = calculateTotal;
    window.submitRentForm = submitRentForm;
    window.openChat = openChat;
    console.log('✅ Rent + Chat functions global!');
};


// Auto global on load
window.addRentFunctionsToGlobal();

document.addEventListener('DOMContentLoaded', () => {
    const rentForm = document.getElementById('rentForm');
    const rentDays = document.getElementById('rentDays');
    
    if (rentForm) {
        rentForm.onsubmit = (e) => {
            e.preventDefault();
            submitRentForm();
        };
    }
    
    if (rentDays) {
        rentDays.onchange = calculateTotal;
    }
    
    // Close on outside click
    document.getElementById('rentModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'rentModal') closeRentModal();
    });
    
    console.log('✅ Rent functions DOM ready!');
});


