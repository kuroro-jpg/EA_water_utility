/**
 * 1. VIEW SWITCHER LOGIC
 * Handles the navigation between sidebar tabs.
 */
function switchView(viewId, navElement) {
    // 1. Hide all view sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });

    // 2. Show the selected view
    const targetSection = document.getElementById(viewId);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    // 3. Update Active State in Sidebar
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    navElement.classList.add('active');

    // 4. Update Breadcrumbs (Visual Polish)
    const breadcrumb = document.getElementById('page-breadcrumb');
    let pageName = navElement.innerText.trim();
    breadcrumb.innerText = `Operations / ${pageName}`;
}

/**
 * 2. TABLE FILTER LOGIC
 * Allows searching within specific tables.
 */
function filterTable(inputInfo, tableId) {
    const filter = inputInfo.value.toUpperCase();
    const table = document.getElementById(tableId);
    const tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        // Search usually looks at the first few columns (ID or Name)
        let found = false;
        const tds = tr[i].getElementsByTagName("td");
        
        for (let j = 0; j < tds.length; j++) {
            if (tds[j]) {
                const txtValue = tds[j].textContent || tds[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    found = true;
                    break;
                }
            }
        }
        
        tr[i].style.display = found ? "" : "none";
    }
}

/**
 * 3. MODAL LOGIC
 * Handles opening and closing the generic form modal.
 */
function openModal() {
    document.getElementById('genericModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('genericModal').style.display = 'none';
}

/**
 * 4. TOAST NOTIFICATION LOGIC
 * Shows a temporary popup message.
 */
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.add('active');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Close modal if user clicks outside the box
window.onclick = function(event) {
    const modal = document.getElementById('genericModal');
    if (event.target == modal) {
        closeModal();
    }
}