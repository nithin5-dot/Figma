# Ex09 Event Registration Web Application
## Date:12-12-2026

## AIM:
To design, develop and deploy a web application for event registration.

## DESIGN STEPS:

### Step 1:
Create a new frame.

### Step 2:
Select any one preset size of your choice.

### Step 3:
Select the shapes you need.

### Step 4:
Import images as needed.

### Step 5:
Create pages based on your need and link them.

### Step 6:

Validate the HTML and CSS code.

### Step 6:

Publish the website in the given URL.

## DESIGN TOOL:
Figma

## CODE:
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Saveetha School | Student Event Registration</title>

    <link rel="stylesheet" href="style.css">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
</head>

<body>

    <!-- NAVIGATION -->
    <header class="header">
        <nav class="navbar">
            <a href="#" class="logo">
                <span class="logo-icon">✦</span>
                SAVEETHA <span> SCHOOL</span>
            </a>

            <div class="nav-links">
                <a href="#home">Home</a>
                <a href="#events">Events</a>
                <a href="#register">Register</a>
            </div>

            <a href="#register" class="nav-button">Join Now ↗</a>
        </nav>
    </header>


    <!-- HERO SECTION -->
    <main>

        <section class="hero" id="home">

            <div class="hero-content">

                <div class="hero-label">
                    <span class="live-dot"></span>
                    SAVEETHA SCHOOL (CBSE) PRESENTS
                </div>

                <h1>
                    UNLEASH YOUR
                    <span class="gradient-text">TALENT.</span>
                    <br>
                    OWN THE
                    <span class="outline-text">STAGE.</span>
                </h1>

                <p class="hero-description">
                    A celebration of creativity, intelligence, sports
                    and imagination. Discover your potential and make
                    unforgettable memories with us.
                </p>

                <div class="hero-buttons">
                    <a href="#register" class="primary-button">
                        Register Now →
                    </a>

                    <a href="#events" class="secondary-button">
                        Explore Events
                    </a>
                </div>

                <div class="hero-stats">
                    <div>
                        <h3>04</h3>
                        <p>Exciting Events</p>
                    </div>

                    <div>
                        <h3>100%</h3>
                        <p>Fun & Creativity</p>
                    </div>

                    <div>
                        <h3>01</h3>
                        <p>Big Celebration</p>
                    </div>
                </div>

            </div>

            <div class="hero-art">
                <div class="glow-circle"></div>
                <div class="hero-symbol">✦</div>
                <div class="floating-card card-one">🏆 WIN BIG</div>
                <div class="floating-card card-two">🎨 CREATE MORE</div>
                <div class="floating-card card-three">🚀 DREAM BIG</div>
            </div>

        </section>


        <!-- EVENTS SECTION -->
        <section class="events-section" id="events">

            <div class="section-heading">
                <span class="section-label">DISCOVER YOUR PASSION</span>

                <h2>
                    CHOOSE YOUR
                    <span class="gradient-text">ADVENTURE</span>
                </h2>

                <p>
                    Four exciting opportunities. One unforgettable experience.
                </p>
            </div>


            <div class="events-grid">

                <article class="event-card event-red">
                    <div class="event-number">01</div>
                    <div class="event-icon">🎭</div>

                    <h3>Annual Day</h3>

                    <p>
                        Dance, music, drama and performances.
                        Show everyone your hidden talent.
                    </p>

                    <a href="#register">Participate →</a>
                </article>


                <article class="event-card event-blue">
                    <div class="event-number">02</div>
                    <div class="event-icon">🏆</div>

                    <h3>Sports Day</h3>

                    <p>
                        Experience the excitement of competition
                        and celebrate the spirit of teamwork.
                    </p>

                    <a href="#register">Participate →</a>
                </article>


                <article class="event-card event-purple">
                    <div class="event-number">03</div>
                    <div class="event-icon">🎨</div>

                    <h3>Art Competition</h3>

                    <p>
                        Turn your imagination into colourful
                        masterpieces and creative designs.
                    </p>

                    <a href="#register">Participate →</a>
                </article>


                <article class="event-card event-green">
                    <div class="event-number">04</div>
                    <div class="event-icon">🔬</div>

                    <h3>Science Exhibition</h3>

                    <p>
                        Explore scientific ideas, build projects
                        and present innovative discoveries.
                    </p>

                    <a href="#register">Participate →</a>
                </article>

            </div>

        </section>


        <!-- REGISTRATION SECTION -->
        <section class="registration-section" id="register">

            <div class="registration-wrapper">

                <div class="registration-info">

                    <span class="section-label">YOUR JOURNEY STARTS HERE</span>

                    <h2>
                        READY TO
                        <span class="gradient-text">SHINE?</span>
                    </h2>

                    <p>
                        Complete the registration form and become
                        part of the exciting celebrations at
                        Saveetha School.
                    </p>

                    <div class="info-item">
                        <span>✦</span>
                        <div>
                            <h4>Easy Registration</h4>
                            <p>Simple and quick student registration.</p>
                        </div>
                    </div>

                    <div class="info-item">
                        <span>⚡</span>
                        <div>
                            <h4>Explore Your Talent</h4>
                            <p>Choose an event that matches your passion.</p>
                        </div>
                    </div>

                    <div class="info-item">
                        <span>🏅</span>
                        <div>
                            <h4>Make Memories</h4>
                            <p>Enjoy an unforgettable school experience.</p>
                        </div>
                    </div>

                </div>


                <!-- FORM -->
                <div class="form-card">

                    <div class="form-heading">
                        <span class="form-icon">✦</span>

                        <div>
                            <h3>Student Registration</h3>
                            <p>Enter your details below</p>
                        </div>
                    </div>


                    <form id="registrationForm">

                        <div class="input-group">
                            <label for="studentName">Full Name</label>

                            <input
                                type="text"
                                id="studentName"
                                placeholder="Enter your full name"
                                required
                                maxlength="60"
                            >
                        </div>


                        <div class="form-row">

                            <div class="input-group">
                                <label for="studentClass">Class</label>

                                <select id="studentClass" required>
                                    <option value="">Select class</option>
                                    <option value="Class 6">Class 6</option>
                                    <option value="Class 7">Class 7</option>
                                    <option value="Class 8">Class 8</option>
                                    <option value="Class 9">Class 9</option>
                                    <option value="Class 10">Class 10</option>
                                    <option value="Class 11">Class 11</option>
                                    <option value="Class 12">Class 12</option>
                                </select>
                            </div>

                            <div class="input-group">
                                <label for="section">Section</label>

                                <input
                                    type="text"
                                    id="section"
                                    placeholder="Section"
                                    required
                                    maxlength="5"
                                >
                            </div>

                        </div>


                        <div class="input-group">
                            <label for="rollNumber">Roll Number</label>

                            <input
                                type="text"
                                id="rollNumber"
                                placeholder="Enter your roll number"
                                required
                                maxlength="15"
                            >
                        </div>


                        <div class="input-group">
                            <label for="phone">Mobile Number</label>

                            <input
                                type="tel"
                                id="phone"
                                placeholder="Enter 10-digit mobile number"
                                maxlength="10"
                                inputmode="numeric"
                                required
                            >
                        </div>


                        <div class="input-group">
                            <label for="program">Choose Your Event</label>

                            <select id="program" required>
                                <option value="">Select your event</option>
                                <option value="Annual Day">Annual Day</option>
                                <option value="Sports Day">Sports Day</option>
                                <option value="Art Competition">Art Competition</option>
                                <option value="Science Exhibition">Science Exhibition</option>
                            </select>
                        </div>


                        <button type="submit" class="submit-button">
                            SUBMIT REGISTRATION
                            <span>→</span>
                        </button>

                        <p class="form-note">
                            ✦ Please check your details before submitting.
                        </p>

                    </form>

                </div>

            </div>

        </section>

    </main>


    <!-- SUCCESS POPUP -->
    <div class="modal" id="successModal">

        <div class="modal-content">

            <div class="success-icon">✓</div>

            <h2>Registration Successful!</h2>

            <p id="successText"></p>

            <div class="registration-id" id="registrationID"></div>

            <button id="closeModal" class="modal-button">
                Continue
            </button>

        </div>

    </div>


    <!-- FOOTER -->
    <footer class="footer">

        <h2>SAVEETHA <span>SCHOOL</span></h2>

        <p>Learn. Create. Compete. Achieve.</p>

        <div class="footer-line"></div>

        <p class="copyright">
            © 2026 Saveetha School (CBSE). All Rights Reserved.
        </p>

    </footer>


    <script src="script.js"></script>

</body>
</html>
```

## OUTPUT:

![alt text](<assets/images/screenshot/Figma-Watermarked College App Prototype.png>)

## RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
