// Function to open a modal
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling background
}

// Function to close a modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = ''; // Restore scrolling
}

// Event listener for the 'Start a post' input to open the modal
document.addEventListener('DOMContentLoaded', () => {
    const postInput = document.getElementById('postInput');
    if (postInput) {
        postInput.addEventListener('click', () => openModal('createPostModal'));
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        const createPostModal = document.getElementById('createPostModal');
        if (event.target === createPostModal) {
            closeModal('createPostModal');
        }
    });

    // Handle navigation clicks to switch sections
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSectionId = item.dataset.section;

            // Remove active class from all nav items and content sections
            navItems.forEach(nav => nav.classList.remove('active'));
            contentSections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked nav item
            item.classList.add('active');

            // Show the target content section
            const targetSection = document.getElementById(targetSectionId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // Special handling for profile dropdown to keep 'Me' active
            if (item.closest('.profile-dropdown')) {
                item.classList.add('active'); // Keep 'Me' active
            }
        });
    });

    // Simulate 'Like' button functionality
    document.querySelectorAll('.btn-action').forEach(button => {
        if (button.textContent.includes('Like')) {
            button.addEventListener('click', () => {
                const icon = button.querySelector('i');
                if (icon.classList.contains('fa-thumbs-up')) {
                    icon.classList.remove('fa-thumbs-up');
                    icon.classList.add('fa-solid', 'fa-thumbs-up'); // Change to solid for liked state
                    button.style.color = 'var(--primary-blue)';
                    // Simulate incrementing like count
                    const postStats = button.closest('.post-card').querySelector('.post-stats span:first-child');
                    let currentLikes = parseInt(postStats.textContent.match(/\d+/)[0]);
                    postStats.innerHTML = `<i class="fas fa-thumbs-up"></i> ${currentLikes + 1}`;
                } else {
                    icon.classList.remove('fa-solid', 'fa-thumbs-up');
                    icon.classList.add('fa-thumbs-up'); // Change back to regular
                    button.style.color = 'var(--text-light)';
                    // Simulate decrementing like count
                    const postStats = button.closest('.post-card').querySelector('.post-stats span:first-child');
                    let currentLikes = parseInt(postStats.textContent.match(/\d+/)[0]);
                    postStats.innerHTML = `<i class="fas fa-thumbs-up"></i> ${currentLikes - 1}`;
                }
            });
        }
    });

    // Simulate 'Connect' button functionality
    document.querySelectorAll('.connect-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (button.textContent === 'Connect') {
                button.textContent = 'Pending';
                button.classList.remove('btn-outline');
                button.classList.add('btn-primary');
                button.disabled = true; // Disable after sending request
                setTimeout(() => {
                    button.textContent = 'Connected';
                    button.classList.remove('btn-primary');
                    button.classList.add('btn-outline');
                    button.disabled = false; // Re-enable for demonstration, or keep disabled
                }, 2000); // Simulate connection acceptance after 2 seconds
            } else if (button.textContent === 'Message') {
                alert('Opening messaging for John Doe...');
            }
        });
    });

    // Simulate 'Endorse' button functionality
    document.querySelectorAll('.endorse-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (button.textContent === 'Endorse') {
                button.textContent = 'Endorsed';
                button.classList.remove('btn-outline');
                button.classList.add('btn-primary');
                button.disabled = true;
            } else {
                button.textContent = 'Endorse';
                button.classList.remove('btn-primary');
                button.classList.add('btn-outline');
                button.disabled = false;
            }
        });
    });

    // Simulate 'Post' button in modal
    const postButton = document.getElementById('postButton');
    if (postButton) {
        postButton.addEventListener('click', () => {
            const postContent = document.getElementById('postContent').value.trim();
            if (postContent) {
                alert('Post created successfully! (Simulated)');
                console.log('New Post:', postContent);
                document.getElementById('postContent').value = ''; // Clear textarea
                closeModal('createPostModal');

                // Optionally, dynamically add the new post to the newsfeed
                const newsfeed = document.querySelector('#newsfeed .feed-separator').nextElementSibling;
                const newPostHTML = `
                    <article class="post-card">
                        <div class="post-header">
                            <img src="https://i.pravatar.cc/150?img=6" alt="User Avatar" class="avatar-small">
                            <div class="post-info">
                                <h4>John Doe</h4>
                                <p>Senior Software Engineer at Tech Solutions Inc.</p>
                                <span class="post-time">Just now <i class="fas fa-globe-americas"></i></span>
                            </div>
                        </div>
                        <div class="post-content">
                            <p>${postContent}</p>
                        </div>
                        <div class="post-stats">
                            <span><i class="fas fa-thumbs-up"></i> 0</span>
                            <span>0 comments</span>
                            <span>0 shares</span>
                        </div>
                        <div class="post-actions-row">
                            <button class="btn-action"><i class="fas fa-thumbs-up"></i> Like</button>
                            <button class="btn-action"><i class="fas fa-comment"></i> Comment</button>
                            <button class="btn-action"><i class="fas fa-share"></i> Share</button>
                            <button class="btn-action"><i class="fas fa-paper-plane"></i> Send</button>
                        </div>
                    </article>
                `;
                newsfeed.insertAdjacentHTML('beforebegin', newPostHTML);

                // Re-attach event listeners for new 'Like' buttons
                document.querySelectorAll('.btn-action').forEach(button => {
                    if (button.textContent.includes('Like') && !button.dataset.listenerAdded) {
                        button.addEventListener('click', () => {
                            const icon = button.querySelector('i');
                            if (icon.classList.contains('fa-thumbs-up')) {
                                icon.classList.remove('fa-thumbs-up');
                                icon.classList.add('fa-solid', 'fa-thumbs-up');
                                button.style.color = 'var(--primary-blue)';
                                const postStats = button.closest('.post-card').querySelector('.post-stats span:first-child');
                                let currentLikes = parseInt(postStats.textContent.match(/\d+/)[0]);
                                postStats.innerHTML = `<i class="fas fa-thumbs-up"></i> ${currentLikes + 1}`;
                            } else {
                                icon.classList.remove('fa-solid', 'fa-thumbs-up');
                                icon.classList.add('fa-thumbs-up');
                                button.style.color = 'var(--text-light)';
                                const postStats = button.closest('.post-card').querySelector('.post-stats span:first-child');
                                let currentLikes = parseInt(postStats.textContent.match(/\d+/)[0]);
                                postStats.innerHTML = `<i class="fas fa-thumbs-up"></i> ${currentLikes - 1}`;
                            }
                        });
                        button.dataset.listenerAdded = 'true'; // Mark as having listener
                    }
                });

            } else {
                alert('Please enter some content for your post.');
            }
        });
    }

    // Simulate 'Load More' buttons
    document.querySelectorAll('.load-more-btn').forEach(button => {
        button.addEventListener('click', () => {
            alert('Loading more content... (Simulated)');
            // In a real application, you would fetch more data and append it here.
            // For this demo, we just show an alert.
        });
    });

    // Handle profile dropdown click to prevent default navigation
    const profileDropdownNav = document.querySelector('.profile-dropdown .nav-item');
    if (profileDropdownNav) {
        profileDropdownNav.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default navigation for the dropdown itself
            // The dropdown content links will handle section switching
        });
    }

    // Handle 'View Profile' link in left sidebar
    const viewProfileLink = document.querySelector('.view-profile-link');
    if (viewProfileLink) {
        viewProfileLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Simulate click on the 'Me' nav item to switch to profile section
            document.querySelector('.navbar-right .nav-item[data-section="profile"]').click();
        });
    }
});
