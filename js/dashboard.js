
// Load user data and dashboard
async function loadDashboard() {
    const email = localStorage.getItem('email');
    if (!email) return;

    try {
        // Load user profile
        const userRes = await fetch(`http://localhost:3000/getUser?email=${email}`);
        const user = await userRes.json();
        if (user.first) {
            document.getElementById('profileName').value = `${user.first} ${user.last || ''}`;
            document.getElementById('profileEmail').value = user.email;
            document.getElementById('profilePhone').value = user.phone || '';
            // Avatar
            const firstLetter = user.first.charAt(0).toUpperCase();
            document.querySelectorAll('.profile-avatar, .user-avatar').forEach(el => el.textContent = firstLetter);
        }

        // Load user items (My Listings count)
        const itemsRes = await fetch(`http://localhost:3000/userItems?email=${email}`);
        const items = await itemsRes.json();
        document.querySelector('.stat-card.wishlist .stat-value').textContent = items.length;
        console.log('User items:', items);

        // Load ALL approved listings for Browse
        const allItemsRes = await fetch('http://localhost:3000/allItems');
        const allItems = await allItemsRes.json();
        

        // POPULATE BROWSE GRID
        const grid = document.getElementById('browseListingsGrid');
        if (grid && allItems.length > 0) {
            grid.innerHTML = allItems.map(item => `
                <div class="listing-card">
                    <div style="height: 180px; background: linear-gradient(135deg, ${item.category === 'Electronics' ? '#667eea' : item.category === 'Vehicles' ? '#764ba2' : '#f093fb'}, #f5576c); display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem; font-weight: bold;">${item.name.charAt(0).toUpperCase()}</div>
                    <div class="card-content">
                        <h3>${item.name}</h3>
                        <div class="location"><i class="fas fa-map-marker-alt"></i> ${item.location}</div>

                    <div class="price">₹${item.price}/day</div>

                        <div style="color: #666; margin-bottom: 1rem;">${item.category}</div>

                        <div class="actions">
                            <button class="rent-btn" onclick="openRentModal('${item._id}', '${item.name}', ${item.price})"><i class="fas fa-key"></i> Rent Now (COD)</button>
                            <button class="msg-btn" onclick="openChat('${item.ownerEmail}', '${item.name}')"><i class="fas fa-comment"></i></button>
                            <button class="wishlist-btn"><i class="fas fa-heart"></i></button>
                        </div>

                    </div>
                </div>
            `).join('');
        }
        console.log('Browse listings loaded:', allItems.length);


    } catch (err) {
        console.error('Dashboard load error:', err);
    }
}


// Logout
function logout() {
    localStorage.removeItem('email');
    window.location.href = 'user.html';
}

// Init
document.addEventListener('DOMContentLoaded', loadDashboard);

