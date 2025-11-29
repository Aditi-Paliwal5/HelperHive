// Sample service data
let services = [
    { 
        id: 1, 
        serviceName: "Water Leakage Repair",
        service_ID: "PLM001",
        desc: "Professional water leakage repair service includes detection and fixing of leaks in pipes, faucets, and plumbing fixtures. Our experienced plumbers use advanced equipment to identify the source of leaks and provide long-lasting solutions. We handle both minor drips and major pipe bursts with equal expertise.",
        category: "Plumbing",
        price: "49.99"
    },
    { 
        id: 2, 
        serviceName: "Drainage Cleaning",
        service_ID: "PLM002",
        desc: "Comprehensive drainage cleaning service to unclog and maintain your drainage systems. We use professional-grade equipment and eco-friendly cleaning solutions to remove blockages, prevent future clogs, and ensure smooth water flow. Service includes inspection, cleaning, and maintenance recommendations.",
        category: "Plumbing",
        price: "79.99"
    },
    { 
        id: 3, 
        serviceName: "Deep House Cleaning",
        service_ID: "CLN001",
        desc: "Complete house deep cleaning service",
        category: "Cleaning",
        price: "149.99"
    },
    { 
        id: 4, 
        serviceName: "Furniture Assembly",
        service_ID: "CPT001",
        desc: "Assembly of all types of furniture",
        category: "Carpentry",
        price: "89.99"
    },
    { 
        id: 5, 
        serviceName: "Garden Maintenance",
        service_ID: "GDN001",
        desc: "Regular garden maintenance and landscaping",
        category: "Gardening",
        price: "99.99"
    }
];

// Function to truncate text
function truncateText(text, wordLimit) {
    const words = text.split(' ');
    if (words.length > wordLimit) {
        return words.slice(0, wordLimit).join(' ') + '...';
    }
    return text;
}

// Function to render the service table
function renderServiceTable() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';

    services.forEach(service => {
        const tr = document.createElement('tr');
        const truncatedDesc = truncateText(service.desc, 10); // Truncate to 10 words
        
        tr.innerHTML = `
            <td>${service.serviceName}</td>
            <td>${service.service_ID}</td>
            <td class="description-cell" onclick="showFullDescription(${service.id})" style="cursor: pointer;">
                ${truncatedDesc}
            </td>
            <td>${service.category}</td>
            <td>$${service.price}</td>
            <td class="action-buttons">
                <button class="edit-btn" onclick="editService(${service.id})">
                    <i class='bx bx-edit'></i>
                </button>
                <button class="delete-btn" onclick="deleteService(${service.id})">
                    <i class='bx bx-trash'></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Function to delete a service
function deleteService(id) {
    const modalHTML = `
        <div class="modal fade" id="deleteServiceModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Confirm Delete</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Are you sure you want to delete this service? This action cannot be undone.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-danger" onclick="confirmDelete(${id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('deleteServiceModal'));
    modal.show();

    document.getElementById('deleteServiceModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Function to confirm delete
function confirmDelete(id) {
    services = services.filter(service => service.id !== id);
    renderServiceTable();
    bootstrap.Modal.getInstance(document.getElementById('deleteServiceModal')).hide();
    showToast('Service deleted successfully!');
}

// Function to edit a service
function editService(id) {
    const service = services.find(service => service.id === id);
    if (!service) return;

    const modalHTML = `
        <div class="modal fade" id="editServiceModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Edit Service</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="editServiceForm">
                            <div class="mb-3">
                                <label class="form-label">Service Name</label>
                                <input type="text" class="form-control" id="editServiceName" value="${service.serviceName}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Service ID</label>
                                <input type="text" class="form-control" id="editServiceID" value="${service.service_ID}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Description</label>
                                <textarea class="form-control" id="editDesc" required>${service.desc}</textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Category</label>
                                <select class="form-control" id="editCategory" required>
                                    <option value="Plumbing" ${service.category === 'Plumbing' ? 'selected' : ''}>Plumbing</option>
                                    <option value="Cleaning" ${service.category === 'Cleaning' ? 'selected' : ''}>Cleaning</option>
                                    <option value="Carpentry" ${service.category === 'Carpentry' ? 'selected' : ''}>Carpentry</option>
                                    <option value="Gardening" ${service.category === 'Gardening' ? 'selected' : ''}>Gardening</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Price ($)</label>
                                <input type="number" step="0.01" class="form-control" id="editPrice" value="${service.price}" required>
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

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('editServiceModal'));
    modal.show();

    document.getElementById('editServiceModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Function to save edited service details
function saveEdit(id) {
    const service = services.find(service => service.id === id);
    if (!service) return;

    service.serviceName = document.getElementById('editServiceName').value;
    service.service_ID = document.getElementById('editServiceID').value;
    service.desc = document.getElementById('editDesc').value;
    service.category = document.getElementById('editCategory').value;
    service.price = document.getElementById('editPrice').value;

    renderServiceTable();
    bootstrap.Modal.getInstance(document.getElementById('editServiceModal')).hide();
    showToast('Service updated successfully!');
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
document.addEventListener('DOMContentLoaded', renderServiceTable);

// Function to generate a new service ID based on category
function generateServiceID(category) {
    const prefix = category.substring(0, 3).toUpperCase();
    const existingIds = services
        .filter(s => s.service_ID.startsWith(prefix))
        .map(s => parseInt(s.service_ID.slice(3)));
    const maxId = Math.max(0, ...existingIds);
    return `${prefix}${String(maxId + 1).padStart(3, '0')}`;
}

// Function to add new service
function addNewService() {
    const modalHTML = `
        <div class="modal fade" id="addServiceModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Service</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="addServiceForm">
                            <div class="mb-3">
                                <label class="form-label">Service Name</label>
                                <input type="text" class="form-control" id="newServiceName" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Category</label>
                                <select class="form-control" id="newCategory" onchange="updateServiceID()" required>
                                    <option value="">Select Category</option>
                                    <option value="Plumbing">Plumbing</option>
                                    <option value="Cleaning">Cleaning</option>
                                    <option value="Carpentry">Carpentry</option>
                                    <option value="Gardening">Gardening</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Service ID</label>
                                <input type="text" class="form-control" id="newServiceID" readonly>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Description</label>
                                <textarea class="form-control" id="newDesc" required></textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Price ($)</label>
                                <input type="number" step="0.01" class="form-control" id="newPrice" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="saveNewService()">Add Service</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('addServiceModal'));
    modal.show();

    document.getElementById('addServiceModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}

// Function to update Service ID based on selected category
function updateServiceID() {
    const category = document.getElementById('newCategory').value;
    if (category) {
        const newServiceID = generateServiceID(category);
        document.getElementById('newServiceID').value = newServiceID;
    } else {
        document.getElementById('newServiceID').value = '';
    }
}

// Function to save new service
function saveNewService() {
    const form = document.getElementById('addServiceForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const newService = {
        id: services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1,
        serviceName: document.getElementById('newServiceName').value,
        service_ID: document.getElementById('newServiceID').value,
        desc: document.getElementById('newDesc').value,
        category: document.getElementById('newCategory').value,
        price: document.getElementById('newPrice').value
    };

    services.push(newService);
    renderServiceTable();
    bootstrap.Modal.getInstance(document.getElementById('addServiceModal')).hide();
    showToast('New service added successfully!');
}

// Function to show full description in modal
function showFullDescription(id) {
    const service = services.find(service => service.id === id);
    if (!service) return;

    const modalHTML = `
        <div class="modal fade" id="descriptionModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${service.serviceName}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <h6>Full Description:</h6>
                        <p>${service.desc}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('descriptionModal'));
    modal.show();

    document.getElementById('descriptionModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}
