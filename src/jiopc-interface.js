// JioPC Interface JavaScript

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the interface
    initializeInterface();
});

/**
 * Initialize the interface and set up event listeners
 */
function initializeInterface() {
    // Set up event listeners for the Get Started buttons
    setupComputerSelectionButtons();
    
    // Set up event listeners for the control buttons (minimize, close, etc.)
    setupControlButtons();
    
    // Set up the chat input functionality
    setupChatInput();
    
    // Add some animation to the welcome message
    animateWelcomeMessage();
}

/**
 * Set up event listeners for the computer selection buttons
 */
function setupComputerSelectionButtons() {
    document.querySelectorAll('.get-started-btn').forEach((button, index) => {
        button.addEventListener('click', () => {
            const computerTypes = ['Regular', 'Pro', 'Pro Max'];
            const selectedType = computerTypes[index];
            
            // Start the card animation sequence
            startCardAnimationSequence(index, selectedType);
        });
    });
}

/**
 * Start the card animation sequence
 * @param {number} selectedIndex - The index of the selected card
 * @param {string} selectedType - The type of computer selected
 */
function startCardAnimationSequence(selectedIndex, selectedType) {
    const cards = document.querySelectorAll('.computer-card');
    const selectedCard = cards[selectedIndex];
    const computerOptions = document.querySelector('.computer-options');
    
    console.log('=== ANIMATION SEQUENCE START ===');
    console.log(`Selected card index: ${selectedIndex}`);
    console.log(`Selected type: ${selectedType}`);
    
    // Disable all interactions
    computerOptions.classList.add('animating');
    document.querySelectorAll('.get-started-btn').forEach(btn => {
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
    });
    
    // STEP 1: User clicks card - other cards dissolve
    console.log('STEP 1: Dissolving other cards...');
    cards.forEach((card, index) => {
        if (index !== selectedIndex) {
            card.classList.add('card-dissolving');
            console.log(`Card ${index} dissolving`);
        }
    });
    
    // STEP 2: After other cards dissolve, selected card moves to center
    setTimeout(() => {
        console.log('STEP 2: Moving selected card to center...');
        
        // Calculate center position
        const viewportCenter = window.innerWidth / 2;
        const cardRect = selectedCard.getBoundingClientRect();
        const cardCenter = cardRect.left + (cardRect.width / 2);
        const moveDistance = viewportCenter - cardCenter;
        
        console.log(`Moving card by ${moveDistance}px to center`);
        
        // Add moving class and set up for animation
        selectedCard.classList.add('card-moving');
        
        // Set up smooth transition
        selectedCard.style.transition = 'transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
        selectedCard.style.transform = 'none';
        
        // Force reflow
        selectedCard.offsetHeight;
        
        // Move to center
        selectedCard.style.transform = `translateX(${moveDistance}px)`;
        
        // STEP 3: After card reaches center, dissolve it in the translated position
        setTimeout(() => {
            console.log('STEP 3: Dissolving selected card in translated position...');
            selectedCard.classList.add('card-final-dissolve');
            selectedCard.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            selectedCard.style.opacity = '0';
            // Keep the translateX position and add scale + translateY
            selectedCard.style.transform = `translateX(${moveDistance}px) scale(0.3) translateY(-30px)`;
            selectedCard.style.pointerEvents = 'none';
            
            // After dissolve, show chat interface
            setTimeout(() => {
                console.log('Transitioning to chat interface...');
                showChatInterface(selectedType, selectedIndex);
            }, 800);
            
        }, 1200); // Wait for movement to complete (1.2s)
        
    }, 800); // Wait for other cards to dissolve (0.6s + buffer)
}

/**
 * Highlight the selected computer card
 * @param {number} index - The index of the selected card
 */
function highlightSelectedCard(index) {
    // Remove highlight from all cards
    document.querySelectorAll('.computer-card').forEach(card => {
        card.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.08)';
        card.style.transform = 'scale(1)';
    });
    
    // Add highlight to selected card
    const selectedCard = document.querySelectorAll('.computer-card')[index];
    selectedCard.style.boxShadow = '0 8px 24px rgba(62, 0, 132, 0.2)';
    selectedCard.style.transform = 'scale(1.02)';
    selectedCard.style.transition = 'all 0.3s ease';
}

/**
 * Show a confirmation message to the user
 * @param {string} message - The message to display
 */
function showConfirmationMessage(message) {
    // Create a confirmation message element
    const confirmationEl = document.createElement('div');
    confirmationEl.className = 'confirmation-message';
    confirmationEl.textContent = message;
    confirmationEl.style.position = 'fixed';
    confirmationEl.style.bottom = '100px';
    confirmationEl.style.left = '50%';
    confirmationEl.style.transform = 'translateX(-50%)';
    confirmationEl.style.backgroundColor = '#3E0084';
    confirmationEl.style.color = 'white';
    confirmationEl.style.padding = '12px 24px';
    confirmationEl.style.borderRadius = '8px';
    confirmationEl.style.zIndex = '1000';
    confirmationEl.style.opacity = '0';
    confirmationEl.style.transition = 'opacity 0.3s ease';
    
    // Add to the document
    document.body.appendChild(confirmationEl);
    
    // Fade in
    setTimeout(() => {
        confirmationEl.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        confirmationEl.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(confirmationEl);
        }, 300);
    }, 3000);
}

/**
 * Simulate the loading process after selecting a computer
 * @param {string} computerType - The type of computer selected
 * @param {number} index - The index of the selected computer type
 */
function simulateLoading(computerType, index) {
    // Disable all buttons during the loading process
    document.querySelectorAll('.get-started-btn').forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.7';
        btn.style.cursor = 'not-allowed';
    });
    
    // After a delay, show the chat interface
    setTimeout(() => {
        document.querySelectorAll('.get-started-btn').forEach(btn => {
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.style.cursor = 'pointer';
        });
        
        // Show a success message
        showConfirmationMessage(`${computerType} environment is ready! Launching chat assistant...`);
        
        // After another short delay, show the chat interface
        setTimeout(() => {
            showChatInterface(computerType, index);
        }, 1000);
    }, 2000);
}

/**
 * Show the chat interface after selecting a computer
 * @param {string} computerType - The type of computer selected
 * @param {number} index - The index of the selected computer type
 */
function showChatInterface(computerType, index) {
    // Hide the main content with fade out
    const mainContent = document.querySelector('.main-content');
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(20px)';
    mainContent.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    // Hide the header bar
    const headerBar = document.querySelector('.header-bar');
    headerBar.style.opacity = '0';
    headerBar.style.transform = 'translateY(-20px)';
    headerBar.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    // After fade out, hide the elements completely
    setTimeout(() => {
        mainContent.style.display = 'none';
        headerBar.style.display = 'none';
    }, 500);
    
    // Update the selected plan in the chat message
    const planName = document.querySelector('.plan-name');
    planName.textContent = `${computerType} Plan`;
    
    // Set the correct icon color based on the computer type
    const planIcon = document.querySelector('.plan-icon');
    if (index === 0) {
        planIcon.style.backgroundColor = '#0F3CC9'; // Regular
    } else if (index === 1) {
        planIcon.style.backgroundColor = '#FA7D19'; // Pro
    } else if (index === 2) {
        planIcon.style.backgroundColor = '#00B259'; // Pro Max
    }
    
    // Ensure the icon is properly sized
    planIcon.style.width = '24px';
    planIcon.style.height = '24px';
    planIcon.style.padding = '4px';
    
    const planIconImg = planIcon.querySelector('img');
    planIconImg.style.width = '16px';
    planIconImg.style.height = '16px';
    
    // Show the chat interface with fade in
    const chatInterface = document.querySelector('.chat-interface');
    chatInterface.style.display = 'flex';
    chatInterface.style.opacity = '0';
    chatInterface.style.transform = 'translateY(20px)';
    chatInterface.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    // Fade in the chat interface
    setTimeout(() => {
        chatInterface.style.opacity = '1';
        chatInterface.style.transform = 'translateY(0)';
    }, 100);
    
    // Show loader and then messages with delay
    showChatMessagesWithLoader();
    
    // Set up category selection
    setupCategorySelection();
}

/**
 * Show chat messages with loader animation
 */
function showChatMessagesWithLoader() {
    // Show first loader (it's already visible by default)
    const firstLoader = document.querySelector('.chat-message:first-child .chat-loader');
    const firstLoaderMessage = document.querySelector('.chat-message:first-child');
    
    if (firstLoaderMessage) {
        firstLoaderMessage.style.display = 'flex';
    }
    
    // After 2 seconds, hide loader and show first message
    setTimeout(() => {
        if (firstLoaderMessage) {
            firstLoaderMessage.style.display = 'none';
        }
        
        // Show first message
        const firstMessage = document.querySelector('.chat-message:nth-child(2)');
        if (firstMessage) {
            firstMessage.style.display = 'flex';
            firstMessage.style.opacity = '0';
            firstMessage.style.transform = 'translateY(20px)';
            firstMessage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                firstMessage.style.opacity = '1';
                firstMessage.style.transform = 'translateY(0)';
            }, 100);
        }
        
        // Show second loader after first message appears
        setTimeout(() => {
            const secondLoaderMessage = document.querySelector('.chat-message:nth-child(3)');
            if (secondLoaderMessage) {
                secondLoaderMessage.style.display = 'flex';
            }
            
            // After 2 more seconds, hide second loader and show second message
            setTimeout(() => {
                if (secondLoaderMessage) {
                    secondLoaderMessage.style.display = 'none';
                }
                
                // Show second message
                const secondMessage = document.querySelector('.chat-message:nth-child(4)');
                if (secondMessage) {
                    secondMessage.style.display = 'flex';
                    secondMessage.style.opacity = '0';
                    secondMessage.style.transform = 'translateY(20px)';
                    secondMessage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    
                    setTimeout(() => {
                        secondMessage.style.opacity = '1';
                        secondMessage.style.transform = 'translateY(0)';
                    }, 100);
                }
            }, 2000);
        }, 1000);
    }, 2000);
}

/**
 * Set up the category selection functionality
 */
function setupCategorySelection() {
    const categoryItems = document.querySelectorAll('.category-item');
    const continueBtn = document.querySelector('.continue-btn');
    let selectedCategories = 0;
    const maxSelections = 4; // Maximum allowed selections - exactly 4 as shown in the design
    
    // Initially disable the button
    continueBtn.classList.add('disabled');
    continueBtn.disabled = true;
    
    // Update the input placeholder initially
    const inputPlaceholder = document.querySelector('.input-placeholder');
    inputPlaceholder.textContent = `Select ${maxSelections - selectedCategories} more categories...`;
    
    // Pre-select some categories to match the image design (Banking, 3D Modeling, Shopping, A.I.)
    // This is just for demonstration purposes to match the provided image
    const preSelectedCategories = [0, 3, 6, 8]; // Indexes of pre-selected categories (Banking, 3D Modeling, Shopping, A.I.)
    
    // Pre-select categories
    preSelectedCategories.forEach(index => {
        if (categoryItems[index]) {
            categoryItems[index].classList.add('selected');
            selectedCategories++;
        }
    });
    
    // Update button state based on initial selections
    if (selectedCategories === maxSelections) {
        continueBtn.classList.remove('disabled');
        continueBtn.disabled = false;
        inputPlaceholder.textContent = "Click here to confirm your selections...";
        inputPlaceholder.style.color = '#3E0084';
    }
    
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Check if already selected
            if (item.classList.contains('selected')) {
                // Deselect the item
                item.classList.remove('selected');
                selectedCategories--;
            } else {
                // Check if we've reached the maximum selections
                if (selectedCategories >= maxSelections) {
                    // Show a message that max categories are selected
                    showConfirmationMessage(`You can only select ${maxSelections} categories. Deselect one to change your selection.`);
                    return;
                }
                
                // Select the item
                item.classList.add('selected');
                selectedCategories++;
            }
            
            // Update button state based on selection count
            if (selectedCategories === maxSelections) {
                continueBtn.classList.remove('disabled');
                continueBtn.disabled = false;
                
                // Update the input placeholder
                inputPlaceholder.textContent = "Click here to confirm your selections...";
                inputPlaceholder.style.color = '#3E0084';
            } else {
                continueBtn.classList.add('disabled');
                continueBtn.disabled = true;
                
                // Update the input placeholder
                inputPlaceholder.textContent = `Select ${maxSelections - selectedCategories} more categories...`;
                inputPlaceholder.style.color = '#A1A1A1';
            }
        });
    });
    
    // Add event listener to the continue button
    continueBtn.addEventListener('click', () => {
        if (selectedCategories === maxSelections) {
            // Get the names of the selected categories
            const selectedCategoryNames = [];
            document.querySelectorAll('.category-item.selected').forEach(item => {
                selectedCategoryNames.push(item.querySelector('.category-name').textContent);
            });
            
            // Hide the continue button and show security message
            continueBtn.style.display = 'none';
            
            // Hide the previous messages (plan selection and category selection)
            const previousMessages = document.querySelectorAll('.chat-message');
            previousMessages.forEach((message, index) => {
                if (index < 2) { // Hide first two messages (plan selection and category selection)
                    message.style.opacity = '0';
                    message.style.transform = 'translateY(-20px)';
                    message.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    
                    setTimeout(() => {
                        message.style.display = 'none';
                    }, 500);
                }
            });
            
            // Show the security message
            const securityMessage = document.querySelector('.security-message');
            if (securityMessage) {
                securityMessage.style.display = 'flex';
                securityMessage.style.opacity = '0';
                securityMessage.style.transform = 'translateY(20px)';
                securityMessage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    securityMessage.style.opacity = '1';
                    securityMessage.style.transform = 'translateY(0)';
                    
                    // Show banking example after security message
                    setTimeout(() => {
                        // First dissolve all previous messages
                        const previousMessages = document.querySelectorAll('.chat-message, .security-message');
                        previousMessages.forEach((message) => {
                            message.style.opacity = '0';
                            message.style.transform = 'translateY(-20px)';
                            message.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            
                            setTimeout(() => {
                                message.style.display = 'none';
                            }, 500);
                        });
                        
                        // After dissolve animation, show banking example
                        setTimeout(() => {
                            const bankingExample = document.querySelector('.banking-example-message');
                            if (bankingExample) {
                                bankingExample.style.display = 'flex';
                                bankingExample.style.opacity = '0';
                                bankingExample.style.transform = 'translateY(20px)';
                                bankingExample.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                                
                                setTimeout(() => {
                                    bankingExample.style.opacity = '1';
                                    bankingExample.style.transform = 'translateY(0)';
                                    
                                    // Show success screen after 3 seconds and dissolve banking example
                                    setTimeout(() => {
                                        // Hide banking example
                                        bankingExample.style.opacity = '0';
                                        bankingExample.style.transform = 'translateY(-20px)';
                                        bankingExample.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                                        
                                        setTimeout(() => {
                                            bankingExample.style.display = 'none';
                                            
                                            // Show success screen centered in chat window
                                            const successScreen = document.querySelector('.success-completion-screen');
                                            if (successScreen) {
                                                successScreen.style.display = 'flex';
                                                successScreen.style.opacity = '0';
                                                successScreen.style.transform = 'translateY(20px)';
                                                successScreen.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                                                
                                                setTimeout(() => {
                                                    successScreen.style.opacity = '1';
                                                    successScreen.style.transform = 'translateY(0)';
                                                }, 100);
                                            }
                                        }, 500);
                                    }, 3000);
                                }, 100);
                            }
                        }, 600); // Wait for dissolve animation to complete
                    }, 1000);
                }, 100);
            }
            
            // Handle the continue action
            showConfirmationMessage(`Categories selected: ${selectedCategoryNames.join(', ')}`);
            
            // Here you would typically process the selected categories
            // For now, we'll just show a confirmation
            setTimeout(() => {
                showConfirmationMessage('Your environment is ready with the selected categories!');
            }, 2000);
        }
    });
}

/**
 * Set up event listeners for the control buttons
 */
function setupControlButtons() {
    document.querySelectorAll('.control-button').forEach((button, index) => {
        button.addEventListener('click', () => {
            if (index === 0) {
                // Minimize action (for demonstration purposes)
                console.log('Minimize clicked');
            } else if (index === 1) {
                // Minimize window action
                console.log('Minimize window clicked');
                // In Electron, you would use:
                // require('electron').remote.getCurrentWindow().minimize();
            } else if (index === 2) {
                // Close action - close the app
                console.log('Close clicked');
                closeApp();
            }
        });
    });
}

/**
 * Close the application
 */
function closeApp() {
    if (window.closeElectronApp) {
        window.closeElectronApp();
    } else {
        window.close();
    }
}

/**
 * Set up the chat input functionality
 */
function setupChatInput() {
    const inputContainer = document.querySelector('.input-container');
    const inputPlaceholder = document.querySelector('.input-placeholder');
    const sendButton = document.querySelector('.send-button');
    
    // Check if the input element already exists (to prevent duplicates)
    let inputElement = inputContainer.querySelector('.chat-input');
    
    // If the input element doesn't exist, create it
    if (!inputElement) {
        inputElement = document.createElement('input');
        inputElement.type = 'text';
        inputElement.className = 'chat-input';
        inputElement.style.display = 'none';
        inputElement.style.width = '100%';
        inputElement.style.border = 'none';
        inputElement.style.outline = 'none';
        inputElement.style.background = 'transparent';
        inputElement.style.fontSize = '24px';
        inputElement.style.fontWeight = '500';
        inputElement.style.fontFamily = 'JioType, Roboto, sans-serif';
        inputElement.style.color = '#141414';
        inputElement.style.padding = '0';
        inputElement.setAttribute('placeholder', 'Type your message here...');
        
        // Insert the input element before the placeholder
        inputContainer.insertBefore(inputElement, inputPlaceholder);
    }
    
    // When the container is clicked, hide the placeholder and show the input
    inputContainer.addEventListener('click', () => {
        inputPlaceholder.style.display = 'none';
        inputElement.style.display = 'block';
        inputElement.focus();
    });
    
    // When the input receives text, enable the send button
    inputElement.addEventListener('input', () => {
        if (inputElement.value.trim() !== '') {
            sendButton.style.opacity = '1';
            sendButton.disabled = false;
        } else {
            sendButton.style.opacity = '0.3';
            sendButton.disabled = true;
        }
    });
    
    // When the input loses focus and is empty, show the placeholder again
    inputElement.addEventListener('blur', () => {
        if (inputElement.value.trim() === '') {
            inputPlaceholder.style.display = 'block';
            inputElement.style.display = 'none';
        }
    });
    
    // Handle sending messages
    sendButton.addEventListener('click', () => {
        if (!sendButton.disabled && inputElement.value.trim() !== '') {
            sendMessage(inputElement.value);
            inputElement.value = '';
            
            // Reset the button state
            sendButton.style.opacity = '0.3';
            sendButton.disabled = true;
        }
    });
    
    // Also send message on Enter key
    inputElement.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && inputElement.value.trim() !== '') {
            sendMessage(inputElement.value);
            inputElement.value = '';
            
            // Reset the button state
            sendButton.style.opacity = '0.3';
            sendButton.disabled = true;
        }
    });
    
    // Add some initial animation to the input area
    const inputArea = document.querySelector('.input-area');
    inputArea.style.transform = 'translateY(20px)';
    inputArea.style.opacity = '0';
    inputArea.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
    
    // Show input area immediately on plan selection screen
    setTimeout(() => {
        inputArea.style.transform = 'translateY(0)';
        inputArea.style.opacity = '1';
    }, 500); // Reduced delay to 500ms for faster appearance
    
    // Add window resize event listener for responsiveness
    window.addEventListener('resize', handleResize);
    
    // Initial call to handle resize
    handleResize();
    
    // Add Enter and Space key listeners for success screen
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            const successScreen = document.querySelector('.success-completion-screen');
            if (successScreen && successScreen.style.display === 'flex') {
                // Start dissolve animation
                successScreen.style.opacity = '0';
                successScreen.style.transform = 'translateY(20px)';
                successScreen.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                // Also dissolve the chat interface
                const chatInterface = document.querySelector('.chat-interface');
                if (chatInterface) {
                    chatInterface.style.opacity = '0';
                    chatInterface.style.transform = 'translateY(20px)';
                    chatInterface.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                }
                
                // Different actions based on key pressed
                setTimeout(() => {
                    if (event.key === 'Enter') {
                        // Close application
                        closeApp();
                    } else if (event.key === ' ') {
                        // Restart application from splash screen
                        window.location.href = 'splash.html';
                    }
                }, 500);
            }
        }
    });
}

/**
 * Handle window resize events for responsive design
 */
function handleResize() {
    const width = window.innerWidth;
    const cards = document.querySelectorAll('.computer-card');
    
    // Adjust card sizes based on screen width
    if (width < 768) {
        cards.forEach(card => {
            card.style.maxWidth = '100%';
        });
    } else if (width < 1200) {
        cards.forEach(card => {
            card.style.maxWidth = '340px';
        });
    } else {
        cards.forEach(card => {
            card.style.maxWidth = '360px';
        });
    }
}

/**
 * Send a message from the user
 * @param {string} message - The message to send
 */
function sendMessage(message) {
    console.log('Sending message:', message);
    // Here you would typically send the message to a backend service
    // For now, we'll just show a confirmation
    showConfirmationMessage('Message sent!');
}

/**
 * Animate the welcome message with a fade-in effect
 */
function animateWelcomeMessage() {
    const welcomeSection = document.querySelector('.welcome-section');
    welcomeSection.style.opacity = '0';
    welcomeSection.style.transform = 'translateY(20px)';
    welcomeSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    
    setTimeout(() => {
        welcomeSection.style.opacity = '1';
        welcomeSection.style.transform = 'translateY(0)';
    }, 300);
    
    // Also animate the computer cards with a staggered delay
    document.querySelectorAll('.computer-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 500 + (index * 200)); // Staggered delay for each card
    });
}
