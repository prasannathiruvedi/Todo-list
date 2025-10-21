// Wholesome Todo App - Frontend JavaScript
class TodoApp {
    constructor() {
        this.todos = [];
        this.categories = [];
        this.currentEditId = null;
        this.currentAddItemType = null;
        this.currentFilter = { type: 'all', id: null };
        
        this.init();
    }

    async init() {
        await this.loadData();
        this.setupEventListeners();
        this.renderTodos();
        this.updateStats();
    }

    async loadData() {
        try {
            // Load todos and categories in parallel
            const [todosResponse, categoriesResponse] = await Promise.all([
                fetch('/api/todos'),
                fetch('/api/categories')
            ]);

            this.todos = await todosResponse.json();
            this.categories = await categoriesResponse.json();

            this.populateFilters();
            this.populateCategorySelect();
            this.populateSidebar();
        } catch (error) {
            console.error('Error loading data:', error);
            this.showNotification('Error loading data', 'error');
        }
    }

    setupEventListeners() {
        // Modal controls
        document.getElementById('addTodoBtn').addEventListener('click', () => this.openTodoModal());
        document.getElementById('addFirstTodo').addEventListener('click', () => this.openTodoModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeTodoModal());
        document.getElementById('cancelTodo').addEventListener('click', () => this.closeTodoModal());
        
        // Add item modal controls
        document.getElementById('closeAddItemModal').addEventListener('click', () => this.closeAddItemModal());
        document.getElementById('cancelItem').addEventListener('click', () => this.closeAddItemModal());

        // Form submissions
        document.getElementById('todoForm').addEventListener('submit', (e) => this.handleTodoSubmit(e));
        document.getElementById('addItemForm').addEventListener('submit', (e) => this.handleAddItemSubmit(e));

        // Filters
        document.getElementById('categoryFilter').addEventListener('change', () => this.applyFilters());
        document.getElementById('clearFilters').addEventListener('click', () => this.clearFilters());

        // Image preview
        document.getElementById('todoImage').addEventListener('change', (e) => this.handleImagePreview(e));

        // Sidebar controls
        document.getElementById('openSidebar').addEventListener('click', () => this.openSidebar());
        document.getElementById('closeSidebar').addEventListener('click', () => this.closeSidebar());
        document.getElementById('sidebarOverlay').addEventListener('click', () => this.closeSidebar());
        document.getElementById('showAllTodos').addEventListener('click', () => this.showAllTodos());
        document.getElementById('addNewCategorySidebar').addEventListener('click', () => this.openAddItemModal('category'));

        // Close modals when clicking outside
        document.getElementById('todoModal').addEventListener('click', (e) => {
            if (e.target.id === 'todoModal') this.closeTodoModal();
        });
        document.getElementById('addItemModal').addEventListener('click', (e) => {
            if (e.target.id === 'addItemModal') this.closeAddItemModal();
        });
    }

    populateFilters() {
        const categoryFilter = document.getElementById('categoryFilter');

        // Clear existing options except the first one
        categoryFilter.innerHTML = '<option value="">All Categories</option>';

        // Add categories
        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categoryFilter.appendChild(option);
        });
    }

    populateCategorySelect() {
        const categorySelect = document.getElementById('todoCategory');
        categorySelect.innerHTML = '<option value="">Select a category</option>';

        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.id;
            option.textContent = category.name;
            categorySelect.appendChild(option);
        });

        // Add "Add New Category" option
        const addOption = document.createElement('option');
        addOption.value = 'add_new';
        addOption.textContent = '+ Add New Category';
        categorySelect.appendChild(addOption);
    }


    populateSidebar() {
        this.populateSidebarCategories();
    }

    populateSidebarCategories() {
        const container = document.getElementById('categoriesSidebar');
        container.innerHTML = '';

        this.categories.forEach(category => {
            const categoryDiv = document.createElement('button');
            categoryDiv.className = 'w-full flex items-center space-x-3 px-3 py-2 rounded-lg sidebar-item gmail-label';
            categoryDiv.style.color = category.color;
            categoryDiv.setAttribute('data-category-id', category.id);
            categoryDiv.innerHTML = `
                <span class="text-gray-700">${this.escapeHtml(category.name)}</span>
            `;
            categoryDiv.addEventListener('click', () => this.filterByCategory(category.id));
            container.appendChild(categoryDiv);
        });
    }

    openSidebar() {
        document.getElementById('sidebar').classList.remove('-translate-x-full');
        document.getElementById('sidebarOverlay').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeSidebar() {
        document.getElementById('sidebar').classList.add('-translate-x-full');
        document.getElementById('sidebarOverlay').classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    showAllTodos() {
        this.currentFilter = { type: 'all', id: null };
        this.updateSidebarActiveState();
        this.renderTodos();
        this.closeSidebar();
    }

    filterByCategory(categoryId) {
        this.currentFilter = { type: 'category', id: categoryId };
        this.updateSidebarActiveState();
        this.renderTodos();
        this.closeSidebar();
    }

    updateSidebarActiveState() {
        // Remove active class from all sidebar items
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to current filter
        if (this.currentFilter.type === 'all') {
            document.getElementById('showAllTodos').classList.add('active');
        } else if (this.currentFilter.type === 'category') {
            const categoryButton = document.querySelector(`[data-category-id="${this.currentFilter.id}"]`);
            if (categoryButton) categoryButton.classList.add('active');
        }
    }

    openTodoModal(todo = null) {
        this.currentEditId = todo ? todo.id : null;
        const modal = document.getElementById('todoModal');
        const modalTitle = document.getElementById('modalTitle');
        const form = document.getElementById('todoForm');

        if (todo) {
            modalTitle.textContent = 'Edit Todo';
            document.getElementById('todoTitle').value = todo.title;
            document.getElementById('todoDescription').value = todo.description || '';
            document.getElementById('todoCategory').value = todo.category_id || '';

            // Show image if exists
            if (todo.image_path) {
                document.getElementById('previewImg').src = todo.image_path;
                document.getElementById('imagePreview').classList.remove('hidden');
            }
        } else {
            modalTitle.textContent = 'Add New Todo';
            form.reset();
            document.getElementById('imagePreview').classList.add('hidden');
        }

        modal.classList.remove('hidden');
    }

    closeTodoModal() {
        document.getElementById('todoModal').classList.add('hidden');
        document.getElementById('todoForm').reset();
        document.getElementById('imagePreview').classList.add('hidden');
        this.currentEditId = null;
    }

    openAddItemModal(type) {
        this.currentAddItemType = type;
        const modal = document.getElementById('addItemModal');
        const title = document.getElementById('addItemTitle');
        
        title.textContent = `Add New ${type.charAt(0).toUpperCase() + type.slice(1)}`;
        document.getElementById('addItemForm').reset();
        document.getElementById('itemColor').value = '#3B82F6';
        
        modal.classList.remove('hidden');
    }

    closeAddItemModal() {
        document.getElementById('addItemModal').classList.add('hidden');
        this.currentAddItemType = null;
    }

    async handleTodoSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('title', document.getElementById('todoTitle').value);
        formData.append('description', document.getElementById('todoDescription').value);
        
        const categoryId = document.getElementById('todoCategory').value;
        if (categoryId === 'add_new') {
            this.openAddItemModal('category');
            return;
        }
        formData.append('category_id', categoryId);

        // Add image if selected
        const imageFile = document.getElementById('todoImage').files[0];
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            const url = this.currentEditId ? `/api/todos/${this.currentEditId}` : '/api/todos';
            const method = this.currentEditId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                body: formData
            });

            if (response.ok) {
                this.showNotification(
                    this.currentEditId ? 'Todo updated successfully!' : 'Todo created successfully!',
                    'success'
                );
                this.closeTodoModal();
                await this.loadData();
                this.renderTodos();
                this.updateStats();
            } else {
                throw new Error('Failed to save todo');
            }
        } catch (error) {
            console.error('Error saving todo:', error);
            this.showNotification('Error saving todo', 'error');
        }
    }

    async handleAddItemSubmit(e) {
        e.preventDefault();
        
        const name = document.getElementById('itemName').value;
        const color = document.getElementById('itemColor').value;

        try {
            const response = await fetch(`/api/${this.currentAddItemType}s`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, color })
            });

            if (response.ok) {
                this.showNotification(`${this.currentAddItemType.charAt(0).toUpperCase() + this.currentAddItemType.slice(1)} created successfully!`, 'success');
                this.closeAddItemModal();
                await this.loadData();
                this.populateFilters();
                this.populateCategorySelect();
                this.populateSidebar();
            } else {
                throw new Error(`Failed to create ${this.currentAddItemType}`);
            }
        } catch (error) {
            console.error(`Error creating ${this.currentAddItemType}:`, error);
            this.showNotification(`Error creating ${this.currentAddItemType}`, 'error');
        }
    }

    handleImagePreview(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('previewImg').src = e.target.result;
                document.getElementById('imagePreview').classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    }

    async deleteTodo(id) {
        if (!confirm('Are you sure you want to delete this todo?')) return;

        try {
            const response = await fetch(`/api/todos/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                this.showNotification('Todo deleted successfully!', 'success');
                await this.loadData();
                this.renderTodos();
                this.updateStats();
            } else {
                throw new Error('Failed to delete todo');
            }
        } catch (error) {
            console.error('Error deleting todo:', error);
            this.showNotification('Error deleting todo', 'error');
        }
    }

    async toggleComplete(id) {
        try {
            const todo = this.todos.find(t => t.id === id);
            const formData = new FormData();
            formData.append('title', todo.title);
            formData.append('description', todo.description || '');
            formData.append('category_id', todo.category_id || '');

            const response = await fetch(`/api/todos/${id}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                await this.loadData();
                this.renderTodos();
                this.updateStats();
            }
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    }

    renderTodos() {
        const container = document.getElementById('todosContainer');
        const emptyState = document.getElementById('emptyState');
        
        if (this.todos.length === 0) {
            container.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        
        const filteredTodos = this.getFilteredTodos();
        
        container.innerHTML = filteredTodos.map(todo => this.createTodoCard(todo)).join('');
    }

    getFilteredTodos() {
        const categoryFilter = document.getElementById('categoryFilter').value;

        // Check if sidebar filter is active
        if (this.currentFilter.type !== 'all') {
            if (this.currentFilter.type === 'category') {
                return this.todos.filter(todo => todo.category_id == this.currentFilter.id);
            }
        }

        // Use dropdown filters if no sidebar filter
        return this.todos.filter(todo => {
            const categoryMatch = !categoryFilter || todo.category_id == categoryFilter;
            return categoryMatch;
        });
    }

    createTodoCard(todo) {
        const category = this.categories.find(c => c.id === todo.category_id);
        const categoryColor = category ? category.color : '#6B7280';
        
        return `
            <div class="bg-white rounded-lg shadow-md card-hover overflow-hidden">
                ${todo.image_path ? `
                    <div class="w-full h-48 overflow-hidden">
                        <img src="${todo.image_path}" alt="Todo image" 
                             class="w-full h-full object-cover">
                    </div>
                ` : ''}
                
                <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex-1">
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">${this.escapeHtml(todo.title)}</h3>
                            ${todo.description ? `<p class="text-gray-600 text-sm mb-3">${this.escapeHtml(todo.description)}</p>` : ''}
                        </div>
                        <div class="flex space-x-2 ml-4">
                            <button onclick="todoApp.openTodoModal(${JSON.stringify(todo).replace(/"/g, '&quot;')})" 
                                    class="text-blue-600 hover:text-blue-800">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="todoApp.deleteTodo(${todo.id})" 
                                    class="text-red-600 hover:text-red-800">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                    <div class="flex items-center justify-between mb-4">
                        ${category ? `
                            <span class="px-3 py-1 rounded-full text-xs font-medium text-white" 
                                  style="background-color: ${categoryColor}">
                                ${this.escapeHtml(category.name)}
                            </span>
                        ` : ''}
                        <span class="text-xs text-gray-500">
                            ${new Date(todo.created_at).toLocaleDateString()}
                        </span>
                    </div>

                    <div class="flex items-center justify-between">
                        <button onclick="todoApp.toggleComplete(${todo.id})" 
                                class="flex items-center space-x-2 px-4 py-2 rounded-md transition-colors
                                       ${todo.completed ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                            <i class="fas ${todo.completed ? 'fa-check-circle' : 'fa-circle'}"></i>
                            <span>${todo.completed ? 'Completed' : 'Mark Complete'}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    applyFilters() {
        this.renderTodos();
    }

    clearFilters() {
        document.getElementById('categoryFilter').value = '';
        this.currentFilter = { type: 'all', id: null };
        this.updateSidebarActiveState();
        this.renderTodos();
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;

        document.getElementById('totalTodos').textContent = total;
        document.getElementById('completedTodos').textContent = completed;
        document.getElementById('pendingTodos').textContent = pending;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-white font-medium transform transition-all duration-300 ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        }`;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});
