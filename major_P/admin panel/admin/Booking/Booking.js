// Sample booking data
let bookings = [
    {
        id: "BK001",
        serviceName: "Water Leakage Repair",
        userName: "John Smith",
        taskerName: "Mike Johnson",
        bookingDateTime: "2024-03-20 10:30 AM",
        serviceDateTime: "2024-03-22 02:00 PM",
        location: "123 Main St, New York, NY",
        status: "Pending",
        totalCost: "75.99"
    },
    {
        id: "BK002",
        serviceName: "Deep House Cleaning",
        userName: "Sarah Williams",
        taskerName: "Emily Brown",
        bookingDateTime: "2024-03-19 03:15 PM",
        serviceDateTime: "2024-03-21 09:00 AM",
        location: "456 Park Ave, Boston, MA",
        status: "Active",
        totalCost: "149.99"
    }
];

// Function to render the booking table
function renderBookingTable() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    bookings.forEach(booking => {
        const tr = document.createElement('tr');
        tr.onclick = () => showBookingDetails(booking);
        tr.style.cursor = 'pointer';
        
        tr.innerHTML = `
            <td class="booking-id-col">${booking.id}</td>
            <td class="service-name-col truncate">${booking.serviceName}</td>
            <td class="user-name-col truncate">${booking.userName}</td>
            <td class="date-time-col">${formatDateTime(booking.bookingDateTime)}</td>
            <td class="date-time-col">${formatDateTime(booking.serviceDateTime)}</td>
            <td class="status-col">
                <span class="status-badge ${booking.status.toLowerCase()}">
                    ${booking.status}
                </span>
            </td>
            <td class="cost-col">$${booking.totalCost}</td>
            <td class="actions-col" onclick="event.stopPropagation();">
                <div class="action-buttons">
                    <button class="edit-btn" onclick="editBooking('${booking.id}')" title="Edit Booking">
                        <i class='bx bx-edit-alt'></i>
                    </button>
                    <button class="delete-btn" onclick="deleteBooking('${booking.id}')" title="Cancel Booking">
                        <i class='bx bx-trash-alt'></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Helper function to format date and time
function formatDateTime(dateTimeStr) {
    const date = new Date(dateTimeStr);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Function to generate new booking ID
function generateBookingID() {
    const existingIds = bookings.map(b => parseInt(b.id.slice(2)));
    const maxId = Math.max(0, ...existingIds);
    return `BK${String(maxId + 1).padStart(3, '0')}`;
}

// Function to add new booking
function addNewBooking() {
    const modalHTML = `
        <div class="modal fade" id="addBookingModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Booking</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="newBookingForm">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Service Name</label>
                                    <input type="text" class="form-control" id="serviceName" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">User Name</label>
                                    <input type="text" class="form-control" id="userName" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Tasker Name</label>
                                    <input type="text" class="form-control" id="taskerName" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Total Cost</label>
                                    <input type="number" class="form-control" id="totalCost" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Booking Date & Time</label>
                                    <input type="datetime-local" class="form-control" id="bookingDateTime" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Service Date & Time</label>
                                    <input type="datetime-local" class="form-control" id="serviceDateTime" required>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Location</label>
                                <input type="text" class="form-control" id="location" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="saveNewBooking()">Save Booking</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('addBookingModal'));
    modal.show();

    // Remove modal from DOM when hidden
    document.getElementById('addBookingModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Save New Booking Function
function saveNewBooking() {
    const form = document.getElementById('newBookingForm');
    
    // Basic form validation
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Get form values
    const newBooking = {
        id: generateBookingId(),
        serviceName: document.getElementById('serviceName').value,
        userName: document.getElementById('userName').value,
        taskerName: document.getElementById('taskerName').value,
        bookingDateTime: document.getElementById('bookingDateTime').value,
        serviceDateTime: document.getElementById('serviceDateTime').value,
        location: document.getElementById('location').value,
        totalCost: document.getElementById('totalCost').value,
        status: 'Pending'
    };

    // Add to bookings array
    bookings.push(newBooking);

    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addBookingModal'));
    modal.hide();

    // Refresh table
    renderBookingTable();

    // Show success message
    showNotification('Booking created successfully!', 'success');
}

// Helper function to generate booking ID
function generateBookingId() {
    const lastBooking = bookings[bookings.length - 1];
    if (!lastBooking) return 'BK001';
    
    const lastId = parseInt(lastBooking.id.replace('BK', ''));
    return `BK${String(lastId + 1).padStart(3, '0')}`;
}

// Notification function
function showNotification(message, type = 'success') {
    const notification = `
        <div class="notification ${type}">
            ${message}
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', notification);
    const notificationElement = document.querySelector('.notification');
    
    setTimeout(() => {
        notificationElement.remove();
    }, 3000);
}

// Initialize the table when the page loads
document.addEventListener('DOMContentLoaded', renderBookingTable); 

function showBookingDetails(booking) {
    const modalHTML = `
        <div class="modal fade" id="bookingDetailsModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Booking Details</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="booking-details">
                            <div class="detail-header">
                                <div class="booking-id">#${booking.id}</div>
                                <span class="status-badge ${booking.status.toLowerCase()}">
                                    ${booking.status}
                                </span>
                            </div>
                            
                            <div class="detail-section">
                                <h6>Service Information</h6>
                                <div class="detail-grid">
                                    <div class="detail-item">
                                        <label>Service Name</label>
                                        <p>${booking.serviceName}</p>
                                    </div>
                                    <div class="detail-item">
                                        <label>Total Cost</label>
                                        <p class="cost">$${booking.totalCost}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="detail-section">
                                <h6>People</h6>
                                <div class="detail-grid">
                                    <div class="detail-item">
                                        <label>Customer</label>
                                        <p>${booking.userName}</p>
                                    </div>
                                    <div class="detail-item">
                                        <label>Tasker</label>
                                        <p>${booking.taskerName}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="detail-section">
                                <h6>Schedule</h6>
                                <div class="detail-grid">
                                    <div class="detail-item">
                                        <label>Booking Date & Time</label>
                                        <p>${formatDateTime(booking.bookingDateTime)}</p>
                                    </div>
                                    <div class="detail-item">
                                        <label>Service Date & Time</label>
                                        <p>${formatDateTime(booking.serviceDateTime)}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="detail-section">
                                <h6>Location</h6>
                                <p class="location">${booking.location}</p>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('bookingDetailsModal'));
    modal.show();

    document.getElementById('bookingDetailsModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
} 

// Edit Booking Function
function editBooking(bookingId) {
    event.stopPropagation(); // Prevent row click event
    const booking = bookings.find(b => b.id === bookingId);
    
    const modalHTML = `
        <div class="modal fade" id="editBookingModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Edit Booking #${booking.id}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editBookingForm">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Service Name</label>
                                    <input type="text" class="form-control" id="editServiceName" value="${booking.serviceName}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">User Name</label>
                                    <input type="text" class="form-control" id="editUserName" value="${booking.userName}" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Tasker Name</label>
                                    <input type="text" class="form-control" id="editTaskerName" value="${booking.taskerName}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Total Cost</label>
                                    <input type="number" class="form-control" id="editTotalCost" value="${booking.totalCost}" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Booking Date & Time</label>
                                    <input type="datetime-local" class="form-control" id="editBookingDateTime" 
                                        value="${formatDateTimeForInput(booking.bookingDateTime)}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Service Date & Time</label>
                                    <input type="datetime-local" class="form-control" id="editServiceDateTime" 
                                        value="${formatDateTimeForInput(booking.serviceDateTime)}" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <label class="form-label">Location</label>
                                    <input type="text" class="form-control" id="editLocation" value="${booking.location}" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">Status</label>
                                    <select class="form-control" id="editStatus" required>
                                        <option value="Pending" ${booking.status === 'Pending' ? 'selected' : ''}>Pending</option>
                                        <option value="Active" ${booking.status === 'Active' ? 'selected' : ''}>Active</option>
                                        <option value="Completed" ${booking.status === 'Completed' ? 'selected' : ''}>Completed</option>
                                        <option value="Cancelled" ${booking.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="saveEditedBooking('${booking.id}')">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('editBookingModal'));
    modal.show();

    document.getElementById('editBookingModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Save Edited Booking
function saveEditedBooking(bookingId) {
    const form = document.getElementById('editBookingForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex === -1) return;

    const updatedBooking = {
        id: bookingId,
        serviceName: document.getElementById('editServiceName').value,
        userName: document.getElementById('editUserName').value,
        taskerName: document.getElementById('editTaskerName').value,
        bookingDateTime: document.getElementById('editBookingDateTime').value,
        serviceDateTime: document.getElementById('editServiceDateTime').value,
        location: document.getElementById('editLocation').value,
        totalCost: document.getElementById('editTotalCost').value,
        status: document.getElementById('editStatus').value
    };

    bookings[bookingIndex] = updatedBooking;

    const modal = bootstrap.Modal.getInstance(document.getElementById('editBookingModal'));
    modal.hide();

    renderBookingTable();
    showNotification('Booking updated successfully!', 'success');
}

// Delete Booking Function
function deleteBooking(bookingId) {
    event.stopPropagation(); // Prevent row click event
    
    const modalHTML = `
        <div class="modal fade" id="deleteBookingModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Confirm Deletion</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Are you sure you want to delete booking #${bookingId}? This action cannot be undone.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-danger" onclick="confirmDelete('${bookingId}')">Delete Booking</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('deleteBookingModal'));
    modal.show();

    document.getElementById('deleteBookingModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Confirm Delete Function
function confirmDelete(bookingId) {
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    if (bookingIndex === -1) return;

    bookings.splice(bookingIndex, 1);

    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteBookingModal'));
    modal.hide();

    renderBookingTable();
    showNotification('Booking deleted successfully!', 'success');
}

// Helper function to format datetime for input fields
function formatDateTimeForInput(dateTimeStr) {
    const date = new Date(dateTimeStr);
    return date.toISOString().slice(0, 16);
} 