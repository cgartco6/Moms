// Course management functionality
document.addEventListener('DOMContentLoaded', function() {
    // Course data
    const courses = [
        {
            id: 'facebook-blueprint',
            title: 'Facebook Blueprint Master',
            price: 500,
            description: 'Master Facebook marketing to grow your business or side hustle. Learn to create effective ads, engage audiences, and track performance.',
            image: 'fab fa-facebook'
        },
        {
            id: 'academy-six',
            title: 'Academy Six',
            price: 1800,
            description: 'Comprehensive business building course covering six key areas of entrepreneurship specifically tailored for women.',
            image: 'fas fa-chalkboard-teacher'
        },
        {
            id: 'little-learners',
            title: 'Little Learners',
            price: 250,
            description: 'Turn your love for children into a profitable business. Learn to create educational content and activities that sell.',
            image: 'fas fa-child'
        }
    ];

    // Initialize course enrollment buttons
    const enrollButtons = document.querySelectorAll('.btn[data-course]');
    enrollButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const courseId = this.getAttribute('data-course');
            const course = courses.find(c => c.id === courseId);
            
            if (course) {
                initiateEnrollment(course);
            }
        });
    });

    // Enrollment process
    function initiateEnrollment(course) {
        // In a real implementation, this would redirect to a payment processor
        // For this demo, we'll show a confirmation message
        const confirmed = confirm(`You are about to enroll in ${course.title} for R${course.price}. Continue to payment?`);
        
        if (confirmed) {
            // Simulate successful enrollment
            simulatePayment(course);
        }
    }

    // Simulate payment processing
    function simulatePayment(course) {
        // Show loading state
        alert(`Processing payment for ${course.title}...`);
        
        // Simulate API call delay
        setTimeout(() => {
            alert(`Payment successful! You now have access to ${course.title}. Check your email for download instructions.`);
            
            // Record the purchase for self-funding mechanism
            recordPurchase(course.price);
        }, 2000);
    }

    // Record purchase for self-funding
    function recordPurchase(amount) {
        // In a real implementation, this would send data to a server
        console.log(`Purchase recorded: R${amount}`);
        
        // Check if we've reached funding threshold for new course
        checkFundingThreshold();
    }

    // Check if we've reached funding threshold for new course
    function checkFundingThreshold() {
        // This would check against a database in a real implementation
        // For demo purposes, we'll just show a message occasionally
        if (Math.random() > 0.7) {
            alert('Thanks to purchases like yours, we\'re developing a new course! Check back in two weeks.');
        }
    }

    // Course content rewriting functionality
    function optimizeCourseContent() {
        // This would interface with an AI service in a real implementation
        console.log('Course content optimization process started...');
        
        // Simulate AI content improvement
        setTimeout(() => {
            console.log('Course content has been optimized for better learning outcomes!');
        }, 3000);
    }

    // Initialize course optimization
    optimizeCourseContent();
});
