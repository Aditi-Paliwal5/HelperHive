// Sample user data
let users = [
    { id: 1, name: "John Doe", mobile: "1234567890", email: "john@example.com", address: "123 Main St, City, Country" },
    { id: 2, name: "Jane Smith", mobile: "9876543210", email: "jane@example.com", address: "456 Park Ave, City, Country" },
    { id: 3, name: "Mike Johnson", mobile: "5555555555", email: "mike@example.com", address: "789 Oak Rd, City, Country" },
    { id: 4, name: "Sarah Williams", mobile: "4444444444", email: "sarah@example.com", address: "321 Pine St, City, Country" },
    { id: 5, name: "David Brown", mobile: "3333333333", email: "david@example.com", address: "654 Elm St, City, Country" },
    { id: 6, name: "Emma Davis", mobile: "2222222222", email: "emma@example.com", address: "987 Maple Ave, City, Country" },
    { id: 7, name: "James Wilson", mobile: "1111111111", email: "james@example.com", address: "147 Cedar Ln, City, Country" },
    { id: 8, name: "Linda Miller", mobile: "9999999999", email: "linda@example.com", address: "258 Birch Rd, City, Country" },
    { id: 9, name: "Robert Taylor", mobile: "8888888888", email: "robert@example.com", address: "369 Walnut St, City, Country" },
    { id: 10, name: "Patricia Moore", mobile: "7777777777", email: "patricia@example.com", address: "741 Spruce Ave, City, Country" }
];

// Function to render the user table
function renderUserTable() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.mobile}</td>
            <td>${user.email}</td>
            <td>${user.address}</td>
            <td class="action-buttons">
                <button class="edit-btn" onclick="editUser(${user.id})">
                    <i class='bx bx-edit'></i>
                </button>
                <button class="delete-btn" onclick="deleteUser(${user.id})">
                    <i class='bx bx-trash'></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Function to delete a user
function deleteUser(id) {
    // Create delete confirmation modal HTML
    const modalHTML = `
        <div class="modal fade" id="deleteUserModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Confirm Delete</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Are you sure you want to delete this user? This action cannot be undone.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-danger" onclick="confirmDelete(${id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add modal to document
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('deleteUserModal'));
    modal.show();

    // Clean up modal after it's hidden
    document.getElementById('deleteUserModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Add new function to handle delete confirmation
function confirmDelete(id) {
    users = users.filter(user => user.id !== id);
    renderUserTable();
    bootstrap.Modal.getInstance(document.getElementById('deleteUserModal')).hide();
    showToast('User deleted successfully!');
}

// Function to edit a user
function editUser(id) {
    const user = users.find(user => user.id === id);
    if (!user) return;

    // Create modal HTML
    const modalHTML = `
        <div class="modal fade" id="editUserModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Edit User</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editUserForm">
                            <div class="mb-3">
                                <label class="form-label">Name</label>
                                <input type="text" class="form-control" id="editName" value="${user.name}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Mobile</label>
                                <input type="tel" class="form-control" id="editMobile" value="${user.mobile}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-control" id="editEmail" value="${user.email}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Address</label>
                                <input type="text" class="form-control" id="editAddress" value="${user.address}" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="saveEdit(${id})">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add modal to document
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('editUserModal'));
    modal.show();

    // Clean up modal after it's hidden
    document.getElementById('editUserModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Function to save edited user details
function saveEdit(id) {
    const user = users.find(user => user.id === id);
    if (!user) return;

    user.name = document.getElementById('editName').value;
    user.mobile = document.getElementById('editMobile').value;
    user.email = document.getElementById('editEmail').value;
    user.address = document.getElementById('editAddress').value;

    renderUserTable();
    bootstrap.Modal.getInstance(document.getElementById('editUserModal')).hide();
    showToast('User updated successfully!');
}

// Function to show toast notifications
function showToast(message) {
    const toastHTML = `
        <div class="toast-container position-fixed bottom-0 end-0 p-3">
            <div class="toast" role="alert">
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', toastHTML);
    const toastElement = document.querySelector('.toast');
    const toast = new bootstrap.Toast(toastElement);
    toast.show();

    toastElement.addEventListener('hidden.bs.toast', function () {
        this.parentElement.remove();
    });
}

// Initialize the table when the page loads
document.addEventListener('DOMContentLoaded', renderUserTable);
