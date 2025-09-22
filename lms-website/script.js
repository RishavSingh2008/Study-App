document.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('login-page');
    const dashboardPage = document.getElementById('dashboard-page');
    const courseDetailPage = document.getElementById('course-detail-page');
    const lessonPage = document.getElementById('lesson-page');
    const loginBtn = document.getElementById('login-btn');
    const courseGrid = document.getElementById('course-grid');
    const courseContent = document.getElementById('course-content');
    const lessonList = document.getElementById('lesson-list');
    const lessonContent = document.getElementById('lesson-content');
    const backToDashboardBtn = document.getElementById('back-to-dashboard');
    const backToCourseBtn = document.getElementById('back-to-course');

    let currentCourseId = null;

    const courses = [
        {
            id: '1',
            title: 'Introduction to Web Development',
            description: 'Learn the fundamentals of HTML, CSS, and JavaScript.',
            image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            lessons: [
                { id: '1', title: 'Lesson 1: HTML Basics', content: '<h2>HTML Basics</h2><p>This lesson covers the basic structure of an HTML document.</p>' },
                { id: '2', title: 'Lesson 2: CSS Fundamentals', content: '<h2>CSS Fundamentals</h2><p>Learn how to style your web pages with CSS.</p>' }
            ]
        },
        {
            id: '2',
            title: 'Advanced CSS and Sass',
            description: 'Take your CSS skills to the next level with advanced techniques and Sass.',
            image: 'https://images.unsplash.com/photo-1522542550221-35fd19575a2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            lessons: [
                { id: '1', title: 'Lesson 1: Flexbox', content: '<h2>Flexbox</h2><p>A deep dive into the Flexible Box Layout Model.</p>' },
                { id: '2', title: 'Lesson 2: CSS Grid', content: '<h2>CSS Grid</h2><p>Master the CSS Grid Layout module.</p>' }
            ]
        },
        {
            id: '3',
            title: 'JavaScript: The Hard Parts',
            description: 'A deep dive into the core concepts of JavaScript.',
            image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            lessons: [
                { id: '1', title: 'Lesson 1: Closures', content: '<h2>Closures</h2><p>Understand closures and their practical applications.</p>' },
                { id: '2', title: 'Lesson 2: Asynchronous JavaScript', content: '<h2>Asynchronous JavaScript</h2><p>Learn about callbacks, promises, and async/await.</p>' }
            ]
        }
    ];

    loginBtn.addEventListener('click', () => {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        if (email && password) {
            loginPage.classList.add('hidden');
            dashboardPage.classList.remove('hidden');
            displayCourses();
        } else {
            alert('Please enter email and password.');
        }
    });

    backToDashboardBtn.addEventListener('click', () => {
        courseDetailPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
    });

    backToCourseBtn.addEventListener('click', () => {
        lessonPage.classList.add('hidden');
        courseDetailPage.classList.remove('hidden');
    });

    function displayCourses() {
        courseGrid.innerHTML = '';
        courses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.dataset.id = course.id;
            courseCard.innerHTML = `
                <img src="${course.image}" alt="${course.title}">
                <div class="course-info">
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                </div>
            `;
            courseCard.addEventListener('click', () => showCourseDetail(course.id));
            courseGrid.appendChild(courseCard);
        });
    }

    function showCourseDetail(courseId) {
        currentCourseId = courseId;
        const course = courses.find(c => c.id === courseId);
        dashboardPage.classList.add('hidden');
        courseDetailPage.classList.remove('hidden');

        courseContent.innerHTML = `
            <img src="${course.image}" alt="${course.title}">
            <h2>${course.title}</h2>
            <p>${course.description}</p>
        `;

        lessonList.innerHTML = '';
        course.lessons.forEach(lesson => {
            const lessonItem = document.createElement('div');
            lessonItem.className = 'lesson-item';
            lessonItem.dataset.id = lesson.id;
            lessonItem.textContent = lesson.title;
            lessonItem.addEventListener('click', () => showLesson(lesson.id));
            lessonList.appendChild(lessonItem);
        });
    }

    function showLesson(lessonId) {
        const course = courses.find(c => c.id === currentCourseId);
        const lesson = course.lessons.find(l => l.id === lessonId);
        courseDetailPage.classList.add('hidden');
        lessonPage.classList.remove('hidden');

        lessonContent.innerHTML = lesson.content;
    }
});
