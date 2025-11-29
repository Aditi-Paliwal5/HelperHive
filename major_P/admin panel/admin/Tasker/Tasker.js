// // Sample tasker data
// let taskers = [
//     { id: 1, name: "John Doe", experience: "5 years", skills: "Plumbing, Electrical", location: "New York, USA", ratings: "4.8", completedTasks: "50" },
//     { id: 2, name: "Jane Smith", experience: "3 years", skills: "Cleaning, Organizing", location: "Los Angeles, USA", ratings: "4.5", completedTasks: "30" },
//     { id: 3, name: "Mike Johnson", experience: "7 years", skills: "Carpentry, Painting", location: "Chicago, USA", ratings: "4.9", completedTasks: "75" },
//     { id: 4, name: "Sarah Williams", experience: "4 years", skills: "Gardening, Landscaping", location: "Houston, USA", ratings: "4.7", completedTasks: "45" },
//     { id: 5, name: "David Brown", experience: "6 years", skills: "Moving, Assembly", location: "Phoenix, USA", ratings: "4.6", completedTasks: "60" }
// ];

// // Function to render the tasker table
// function renderTaskerTable() {
//     const tbody = document.querySelector('tbody');
//     tbody.innerHTML = '';

//     taskers.forEach(tasker => {
//         const tr = document.createElement('tr');
//         tr.innerHTML = `
//             <td>${tasker.name}</td>
//             <td>${tasker.experience}</td>
//             <td>${tasker.skills}</td>
//             <td>${tasker.location}</td>
//             <td>${tasker.ratings}</td>
//             <td>${tasker.completedTasks}</td>
//             <td class="action-buttons">
//                 <button class="edit-btn" onclick="editTasker(${tasker.id})">
//                     <i class='bx bx-edit'></i>
//                 </button>
//                 <button class="delete-btn" onclick="deleteTasker(${tasker.id})">
//                     <i class='bx bx-trash'></i>
//                 </button>
//             </td>
//         `;
//         tbody.appendChild(tr);
//     });
// }

// // Function to delete a tasker
// function deleteTasker(id) {
//     const modalHTML = `
//         <div class="modal fade" id="deleteTaskerModal" tabindex="-1">
//             <div class="modal-dialog">
//                 <div class="modal-content">
//                     <div class="modal-header">
//                         <h5 class="modal-title">Confirm Delete</h5>
//                         <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
//                     </div>
//                     <div class="modal-body">
//                         <p>Are you sure you want to delete this tasker? This action cannot be undone.</p>
//                     </div>
//                     <div class="modal-footer">
//                         <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
//                         <button type="button" class="btn btn-danger" onclick="confirmDelete(${id})">Delete</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     `;

//     document.body.insertAdjacentHTML('beforeend', modalHTML);
//     const modal = new bootstrap.Modal(document.getElementById('deleteTaskerModal'));
//     modal.show();

//     document.getElementById('deleteTaskerModal').addEventListener('hidden.bs.modal', function () {
//         this.remove();
//     });
// }

// // Function to confirm delete
// function confirmDelete(id) {
//     taskers = taskers.filter(tasker => tasker.id !== id);
//     renderTaskerTable();
//     bootstrap.Modal.getInstance(document.getElementById('deleteTaskerModal')).hide();
//     showToast('Tasker deleted successfully!');
// }

// // Function to edit a tasker
// function editTasker(id) {
//     const tasker = taskers.find(tasker => tasker.id === id);
//     if (!tasker) return;

//     const modalHTML = `
//         <div class="modal fade" id="editTaskerModal" tabindex="-1">
//             <div class="modal-dialog">
//                 <div class="modal-content">
//                     <div class="modal-header">
//                         <h5 class="modal-title">Edit Tasker</h5>
//                         <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
//                     </div>
//                     <div class="modal-body">
//                         <form id="editTaskerForm">
//                             <div class="mb-3">
//                                 <label class="form-label">Name</label>
//                                 <input type="text" class="form-control" id="editName" value="${tasker.name}" required>
//                             </div>
//                             <div class="mb-3">
//                                 <label class="form-label">Experience</label>
//                                 <input type="text" class="form-control" id="editExperience" value="${tasker.experience}" required>
//                             </div>
//                             <div class="mb-3">
//                                 <label class="form-label">Skills</label>
//                                 <input type="text" class="form-control" id="editSkills" value="${tasker.skills}" required>
//                             </div>
//                             <div class="mb-3">
//                                 <label class="form-label">Location</label>
//                                 <input type="text" class="form-control" id="editLocation" value="${tasker.location}" required>
//                             </div>
//                             <div class="mb-3">
//                                 <label class="form-label">Ratings</label>
//                                 <input type="text" class="form-control" id="editRatings" value="${tasker.ratings}" required>
//                             </div>
//                             <div class="mb-3">
//                                 <label class="form-label">Completed Tasks</label>
//                                 <input type="text" class="form-control" id="editCompletedTasks" value="${tasker.completedTasks}" required>
//                             </div>
//                         </form>
//                     </div>
//                     <div class="modal-footer">
//                         <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
//                         <button type="button" class="btn btn-primary" onclick="saveEdit(${id})">Save Changes</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     `;

//     document.body.insertAdjacentHTML('beforeend', modalHTML);
//     const modal = new bootstrap.Modal(document.getElementById('editTaskerModal'));
//     modal.show();

//     document.getElementById('editTaskerModal').addEventListener('hidden.bs.modal', function () {
//         this.remove();
//     });
// }

// // Function to save edited tasker details
// function saveEdit(id) {
//     const tasker = taskers.find(tasker => tasker.id === id);
//     if (!tasker) return;

//     tasker.name = document.getElementById('editName').value;
//     tasker.experience = document.getElementById('editExperience').value;
//     tasker.skills = document.getElementById('editSkills').value;
//     tasker.location = document.getElementById('editLocation').value;
//     tasker.ratings = document.getElementById('editRatings').value;
//     tasker.completedTasks = document.getElementById('editCompletedTasks').value;

//     renderTaskerTable();
//     bootstrap.Modal.getInstance(document.getElementById('editTaskerModal')).hide();
//     showToast('Tasker updated successfully!');
// }

// // Function to show toast notifications
// function showToast(message) {
//     const toastHTML = `
//         <div class="toast-container position-fixed bottom-0 end-0 p-3">
//             <div class="toast" role="alert">
//                 <div class="toast-body">
//                     ${message}
//                 </div>
//             </div>
//         </div>
//     `;

//     document.body.insertAdjacentHTML('beforeend', toastHTML);
//     const toastElement = document.querySelector('.toast');
//     const toast = new bootstrap.Toast(toastElement);
//     toast.show();

//     toastElement.addEventListener('hidden.bs.toast', function () {
//         this.parentElement.remove();
//     });
// }

// // Initialize the table when the page loads
// document.addEventListener('DOMContentLoaded', renderTaskerTable);
